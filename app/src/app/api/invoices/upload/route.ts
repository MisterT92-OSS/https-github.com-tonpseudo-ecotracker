import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openai, analyzeInvoice } from "@/lib/openai";
import { calculateCarbonEmission, getEmissionFactorForInvoice } from "@/lib/emission-factors";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File too large (max 10MB)" },
        { status: 400 }
      );
    }

    // Convert file to base64 for OpenAI Vision
    const bytes = await file.arrayBuffer();
    const base64Image = Buffer.from(bytes).toString("base64");

    // Create invoice record
    const invoice = await prisma.invoice.create({
      data: {
        userId,
        fileName: file.name,
        fileUrl: "supabase-storage", // TODO: Upload to Supabase Storage
        fileSize: file.size,
        mimeType: file.type,
        status: "PROCESSING",
      },
    });

    // Analyze with OpenAI
    let analysis;
    try {
      analysis = await analyzeInvoice(base64Image);
    } catch (error) {
      console.error("OpenAI analysis error:", error);
      await prisma.invoice.update({
        where: { id: invoice.id },
        data: { status: "FAILED" },
      });
      return NextResponse.json(
        { error: "Failed to analyze invoice" },
        { status: 500 }
      );
    }

    // Calculate carbon emissions
    let carbonKg = null;
    const emissionFactorKey = getEmissionFactorForInvoice(analysis.type);
    
    if (emissionFactorKey && analysis.quantity) {
      try {
        carbonKg = calculateCarbonEmission(emissionFactorKey, analysis.quantity);
      } catch (error) {
        console.error("Carbon calculation error:", error);
      }
    }

    // Update invoice with analysis results
    await prisma.invoice.update({
      where: { id: invoice.id },
      data: {
        invoiceType: analysis.type || "OTHER",
        invoiceDate: analysis.date ? new Date(analysis.date) : null,
        totalAmount: analysis.amount,
        quantity: analysis.quantity,
        quantityUnit: analysis.unit,
        carbonKg: carbonKg,
        status: "COMPLETED",
        processedAt: new Date(),
      },
    });

    // Create carbon entry
    if (carbonKg) {
      await prisma.carbonEntry.create({
        data: {
          userId,
          category: mapInvoiceTypeToCategory(analysis.type),
          amountKg: carbonKg,
          entryDate: analysis.date ? new Date(analysis.date) : new Date(),
          invoiceId: invoice.id,
        },
      });
    }

    return NextResponse.json({
      invoiceId: invoice.id,
      analysis: {
        type: analysis.type,
        date: analysis.date,
        amount: analysis.amount,
        quantity: analysis.quantity,
        unit: analysis.unit,
        carbonKg: carbonKg,
      },
    });

  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function mapInvoiceTypeToCategory(invoiceType: string): string {
  switch (invoiceType) {
    case "ELECTRICITY":
    case "GAS":
      return "HOUSING";
    case "FUEL":
    case "TRANSPORT":
      return "TRANSPORT";
    default:
      return "SERVICES";
  }
}

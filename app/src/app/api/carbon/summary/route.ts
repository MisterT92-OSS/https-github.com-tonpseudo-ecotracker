import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

    // Get this month's carbon
    const thisMonthEntries = await prisma.carbonEntry.findMany({
      where: {
        userId,
        entryDate: {
          gte: startOfMonth,
        },
      },
    });

    const totalThisMonth = thisMonthEntries.reduce(
      (sum, entry) => sum + entry.amountKg,
      0
    );

    // Get last month's carbon
    const lastMonthEntries = await prisma.carbonEntry.findMany({
      where: {
        userId,
        entryDate: {
          gte: startOfLastMonth,
          lte: endOfLastMonth,
        },
      },
    });

    const totalLastMonth = lastMonthEntries.reduce(
      (sum, entry) => sum + entry.amountKg,
      0
    );

    // Calculate change
    const change = totalLastMonth > 0
      ? ((totalThisMonth - totalLastMonth) / totalLastMonth) * 100
      : 0;

    // Get recent invoices
    const recentInvoices = await prisma.invoice.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        invoiceType: true,
        carbonKg: true,
        invoiceDate: true,
      },
    });

    return NextResponse.json({
      totalThisMonth,
      totalLastMonth,
      change,
      recentInvoices: recentInvoices.map((inv) => ({
        id: inv.id,
        type: inv.invoiceType || "Autre",
        carbonKg: inv.carbonKg || 0,
        date: inv.invoiceDate?.toISOString() || new Date().toISOString(),
      })),
    });

  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

import Tesseract from 'tesseract.js';

export async function extractTextFromImage(imageData: Buffer): Promise<string> {
  try {
    const result = await Tesseract.recognize(
      imageData,
      'fra+eng', // Français + Anglais
      {
        logger: (m) => console.log(m), // Progress logging
      }
    );
    
    return result.data.text;
  } catch (error) {
    console.error('OCR Error:', error);
    throw new Error('Failed to extract text from image');
  }
}

export async function extractTextFromPDF(pdfBuffer: Buffer): Promise<string> {
  // Pour les PDF, on convertit en image puis OCR
  // Note: Dans une implémentation réelle, utiliser pdf2pic ou similaire
  // Ici, on suppose que le PDF est déjà traité côté client
  
  // Fallback: si c'est une image (PDF converti), on fait OCR
  return extractTextFromImage(pdfBuffer);
}

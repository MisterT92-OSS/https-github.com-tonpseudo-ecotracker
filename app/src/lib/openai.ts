import OpenAI from 'openai'

if (!process.env.OPENAI_API_KEY) {
  throw new Error('OPENAI_API_KEY is not set')
}

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Prompt pour extraction facture
export const INVOICE_EXTRACTION_PROMPT = `
Tu es un expert en analyse de factures. Extrais les informations suivantes de cette facture:

1. TYPE_DE_FACTURE: Électricité, Gaz, Carburant (essence/gazole), Transport, ou Autre
2. DATE: Date de la facture (format ISO: YYYY-MM-DD)
3. MONTANT_TOTAL: Montant total TTC en euros (nombre uniquement)
4. QUANTITE: Quantité consommée (kWh pour électricité/gaz, litres pour carburant, km pour transport)
5. UNITE: Unité de la quantité (kWh, L, km)

Réponds UNIQUEMENT au format JSON suivant:
{
  "type": "ELECTRICITY|GAS|FUEL|TRANSPORT|OTHER",
  "date": "YYYY-MM-DD",
  "amount": 123.45,
  "quantity": 456.78,
  "unit": "kWh|L|km"
}

Si une information n'est pas trouvée, mets null.
`;

export async function analyzeInvoice(imageBase64: string) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o', // Vision model
    messages: [
      {
        role: 'system',
        content: INVOICE_EXTRACTION_PROMPT,
      },
      {
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: {
              url: `data:image/jpeg;base64,${imageBase64}`,
            },
          },
        ],
      },
    ],
    response_format: { type: 'json_object' },
    max_tokens: 500,
  });

  return JSON.parse(response.choices[0].message.content || '{}');
}

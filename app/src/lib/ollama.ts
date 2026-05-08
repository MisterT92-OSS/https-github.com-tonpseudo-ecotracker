// Ollama Integration - 100% Gratuit et Local
// Documentation: https://github.com/ollama/ollama-js

const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';

export async function analyzeInvoiceWithOllama(
  base64Image: string,
  mimeType: string = 'image/jpeg'
): Promise<{
  type: string;
  date: string | null;
  amount: number | null;
  quantity: number | null;
  unit: string | null;
}> {
  const prompt = `Tu es un expert en analyse de factures. Extrais les informations suivantes de cette facture:

1. TYPE_DE_FACTURE: Électricité, Gaz, Carburant (essence/gazole), Transport, ou Autre
2. DATE: Date de la facture (format ISO: YYYY-MM-DD)
3. MONTANT_TOTAL: Montant total TTC en euros (nombre uniquement)
4. QUANTITE: Quantité consommée (kWh pour électricité/gaz, litres pour carburant, km pour transport)
5. UNITE: Unité de la quantité (kWh, L, km)

Réponds UNIQUEMENT au format JSON suivant (pas de markdown, pas de backticks):
{
  "type": "ELECTRICITY|GAS|FUEL|TRANSPORT|OTHER",
  "date": "YYYY-MM-DD",
  "amount": 123.45,
  "quantity": 456.78,
  "unit": "kWh|L|km"
}

Si une information n'est pas trouvée, mets null pour les champs date, amount, quantity, unit.
Si tu ne peux pas déterminer le type, mets "OTHER".
`;

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llava', // Modèle vision (remplacer par 'llama3.2-vision' si dispo)
        prompt: prompt,
        images: [base64Image],
        stream: false,
        format: 'json',
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Ollama error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const content = data.response;

    // Parse JSON response
    try {
      const result = JSON.parse(content);
      return {
        type: result.type || 'OTHER',
        date: result.date || null,
        amount: result.amount ? parseFloat(result.amount) : null,
        quantity: result.quantity ? parseFloat(result.quantity) : null,
        unit: result.unit || null,
      };
    } catch (parseError) {
      console.error('Failed to parse Ollama response:', content);
      // Fallback: return empty structure
      return {
        type: 'OTHER',
        date: null,
        amount: null,
        quantity: null,
        unit: null,
      };
    }
  } catch (error) {
    console.error('Ollama analysis error:', error);
    throw error;
  }
}

// Check if Ollama is running
export async function checkOllamaStatus(): Promise<{
  running: boolean;
  models: string[];
}> {
  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`, {
      method: 'GET',
      signal: AbortSignal.timeout(2000),
    });

    if (!response.ok) {
      return { running: false, models: [] };
    }

    const data = await response.json();
    return {
      running: true,
      models: data.models?.map((m: any) => m.name) || [],
    };
  } catch (error) {
    return { running: false, models: [] };
  }
}

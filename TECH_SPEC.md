# Spécification Technique EcoTracker

## Architecture

```
┌─────────────────┐
│   Next.js App   │
│   (Frontend)    │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼────┐ ┌──▼──────────┐
│  API   │ │  OCR/AI     │
│ Routes │ │  Services   │
└───┬────┘ └─────────────┘
    │
┌───▼───────────┐
│  PostgreSQL   │
│  (Supabase)   │
└───────────────┘
```

## Modèle de Données (Prisma)

```prisma
model User {
  id            String    @id @default(uuid())
  email         String    @unique
  name          String?
  isPremium     Boolean   @default(false)
  createdAt     DateTime  @default(now())
  invoices      Invoice[]
  carbonEntries CarbonEntry[]
}

model Invoice {
  id          String   @id @default(uuid())
  userId      String
  type        InvoiceType  // EDF, TOTAL, SHOPPING, etc.
  fileUrl     String
  rawText     String?  // Texte OCR
  amount      Float?   // Montant en €
  quantity    Float?   // kWh, litres, etc.
  date        DateTime
  createdAt   DateTime @default(now())
  user        User     @relation(fields: [userId], references: [id])
}

model CarbonEntry {
  id          String   @id @default(uuid())
  userId      String
  category    Category // LOGEMENT, TRANSPORT, ALIMENTATION, etc.
  amount      Float    // Tonnes CO2
  date        DateTime
  invoiceId   String?
  createdAt   DateTime @default(now())
  user        User     @relation(fields: [userId], references: [id])
}

enum InvoiceType {
  ELECTRICITY
  GAS
  FUEL
  SHOPPING
  TRANSPORT
  OTHER
}

enum Category {
  LOGEMENT
  TRANSPORT
  ALIMENTATION
  BIENS_SERVICES
}
```

## API Routes

### POST /api/invoices/upload
- Reçoit fichier (PDF/image)
- Lance OCR + extraction
- Retourne données structurées
- Sauvegarde en DB

### POST /api/invoices/analyze
- Analyse une facture avec GPT-4 Vision
- Extrait: type, date, montant, quantité
- Calcule empreinte CO2

### GET /api/carbon/summary
- Retourne résumé mensuel/annuel
- Catégories et totaux

### POST /api/carbon/calculate
- Calcule CO2 à partir des données facture
- Utilise facteurs d'émission

## Intégrations

### OCR
- **Tesseract.js** (gratuit, offline)
- Fallback: **Google Vision API** (payant mais meilleur)

### AI Extraction
- **OpenAI GPT-4 Vision**
- Prompt: "Extraire de cette facture: type (électricité/gaz/essence), date, montant total, quantité consommée (kWh ou litres)"

### Auth
- **Clerk** (recommandé, facile, pricing free tier généreux)
- Alternative: **NextAuth** + custom (plus de taf)

### Base de données
- **Supabase PostgreSQL** (free tier: 500MB, 2M rows/month)
- Alternative: **Railway** (usage based, ~5€/mois)

### Stockage fichiers
- **Supabase Storage** (1GB free)
- Alternative: **Cloudflare R2** (10GB free)

### Paiement
- **Stripe** (standard, 1.5% + 0.25€ par transaction en Europe)

## Facteurs d'Émission (Base ADEME)

| Type | Unité | Facteur kg CO2e |
|------|-------|-----------------|
| Électricité France | kWh | 0.056 |
| Gaz naturel | kWh PCI | 0.227 |
| Essence Sans Plomb 95 | litre | 2.28 |
| Gazole | litre | 2.51 |
| Train (France) | km | 0.004 |
| Voiture essence | km | 0.19 |

Source: Base Carbone® ADEME (mise à jour régulière)

## Sécurité
- Upload limité à PDF/images (10MB max)
- Scan antivirus (ClamAV ou équivalent)
- Données chiffrées au repos (Supabase le fait)
- RGPD compliance (mentions légales, droit à l'effacement)

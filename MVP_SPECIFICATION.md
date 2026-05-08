# Spécification MVP - EcoTracker

Date: 2025-01-08
Version: 1.0
Status: Phase 2 - Draft

---

## 1. Définition MVP

### Scope MVP
Le MVP minimal permet à un utilisateur de:
1. Créer un compte
2. Uploader une facture (PDF ou photo)
3. Avoir les données extraites automatiquement (OCR + IA)
4. Voir son empreinte carbone calculée
5. Accéder à un historique basique

### Hors Scope MVP (V2)
- Mode freemium / paiement
- Export avancés
- Recommandations personnalisées
- Multi-utilisateurs
- Application mobile native
- Intégration bancaire

---

## 2. User Stories MVP

### US-001: Création de compte
**En tant qu'** utilisateur
**Je veux** créer un compte avec email
**Afin de** sauvegarder mes données

**Critères d'acceptation:**
- [ ] Formulaire email + mot de passe
- [ ] Validation email requise
- [ ] Message d'erreur si email déjà utilisé
- [ ] Redirection vers dashboard après création

**Estimation:** 4h

---

### US-002: Upload de facture
**En tant qu'** utilisateur connecté
**Je veux** uploader une facture (PDF/JPG/PNG, max 10MB)
**Afin de** la faire analyser

**Critères d'acceptation:**
- [ ] Drag & drop zone visible
- [ ] Validation type fichier (PDF, JPG, PNG)
- [ ] Validation taille (< 10MB)
- [ ] Barre de progression upload
- [ ] Message succès/erreur

**Estimation:** 4h

---

### US-003: Extraction OCR
**En tant qu'** système
**Je veux** extraire le texte de la facture
**Afin de** l'analyser

**Critères d'acceptation:**
- [ ] OCR Tesseract.js fonctionnel
- [ ] Extraction texte brut stockée
- [ ] Temps traitement < 15 secondes
- [ ] Fallback message si OCR échoue

**Estimation:** 6h

---

### US-004: Analyse IA (OpenAI)
**En tant qu'** système
**Je veux** analyser le texte avec GPT-4 Vision
**Afin d'** extraire: type de facture, date, montant, quantité (kWh/litres)

**Critères d'acceptation:**
- [ ] Appel API OpenAI avec image + prompt
- [ ] Réponse structurée (JSON)
- [ ] Mapping vers modèle de données
- [ ] Gestion erreurs API

**Estimation:** 8h

---

### US-005: Calcul empreinte carbone
**En tant qu'** système
**Je veux** calculer les émissions CO2
**Afin d'** afficher le résultat à l'utilisateur

**Critères d'acceptation:**
- [ ] Base de données facteurs d'émission importée
- [ ] Algorithme calcul selon type facture
- [ ] Résultat en kg CO2e
- [ ] Stockage en base

**Estimation:** 6h

**Facteurs d'émission (base ADEME):**
```
Électricité France: 0.056 kg CO2e / kWh
Gaz naturel: 0.227 kg CO2e / kWh
Essence SP95: 2.28 kg CO2e / litre
Gazole: 2.51 kg CO2e / litre
```

---

### US-006: Dashboard utilisateur
**En tant qu'** utilisateur connecté
**Je veux** voir un tableau de bord
**Afin de** suivre mon empreinte carbone

**Critères d'acceptation:**
- [ ] Total CO2 mois en cours visible
- [ ] Liste des dernières factures analysées
- [ ] Graphique simple (barres) 6 derniers mois
- [ ] Répartition par catégorie (camembert)

**Estimation:** 8h

---

### US-007: Historique des scans
**En tant qu'** utilisateur connecté
**Je veux** consulter l'historique de mes factures
**Afin de** revoir mes calculs passés

**Critères d'acceptation:**
- [ ] Liste paginée (10 items/page)
- [ ] Filtre par type (électricité, transport...)
- [ ] Suppression possible
- [ ] Détail sur clic (modal)

**Estimation:** 4h

---

### US-008: Connexion / Déconnexion
**En tant qu'** utilisateur
**Je veux** me connecter et déconnecter
**Afin d'** accéder sécurisément à mon compte

**Critères d'acceptation:**
- [ ] Formulaire login email/password
- [ ] Session persistante
- [ ] Bouton déconnexion
- [ ] Redirection login si non authentifié

**Estimation:** 3h

---

## 3. Modèle de Données

### Schéma Prisma

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(uuid())
  email         String    @unique
  password      String    // Hashed
  name          String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  invoices      Invoice[]
  carbonEntries CarbonEntry[]
}

model Invoice {
  id          String      @id @default(uuid())
  userId      String
  user        User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  fileName    String
  fileUrl     String
  fileSize    Int
  mimeType    String
  
  status      InvoiceStatus @default(PENDING)
  
  // Données extraites OCR
  rawText     String?
  
  // Données analysées IA
  invoiceType InvoiceType?
  invoiceDate DateTime?
  totalAmount Float?      // Montant en €
  quantity    Float?      // kWh, litres...
  quantityUnit String?    // kWh, L, etc.
  
  // Calcul CO2
  carbonKg    Float?
  
  createdAt   DateTime    @default(now())
  processedAt DateTime?
}

model CarbonEntry {
  id          String      @id @default(uuid())
  userId      String
  user        User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  category    Category
  amountKg    Float       // kg CO2e
  entryDate   DateTime
  invoiceId   String?
  invoice     Invoice?    @relation(fields: [invoiceId], references: [id])
  
  createdAt   DateTime    @default(now())
}

enum InvoiceStatus {
  PENDING
  PROCESSING
  COMPLETED
  FAILED
}

enum InvoiceType {
  ELECTRICITY
  GAS
  FUEL
  TRANSPORT
  SHOPPING
  OTHER
}

enum Category {
  HOUSING
  TRANSPORT
  FOOD
  GOODS
  SERVICES
}
```

---

## 4. Architecture Technique

### Stack

| Couche | Technologie | Justification |
|--------|-------------|---------------|
| Frontend | Next.js 14 (App Router) | SSR, SEO, React moderne |
| Styling | Tailwind CSS + shadcn/ui | Rapidité, cohérence |
| Backend | Next.js API Routes | Unifié, pas de context switch |
| ORM | Prisma | Type-safe, migrations |
| Database | PostgreSQL (Supabase) | Gratuit, scalable |
| Auth | Clerk | Simple, sécurisé, free tier |
| Storage | Supabase Storage | Intégré, free tier 1GB |
| OCR | Tesseract.js | Gratuit, offline capable |
| AI | OpenAI GPT-4 Vision | Extraction structurée fiable |
| Hosting | Vercel | Déploiement auto, CDN |

### Structure Dossiers

```
eco-tracker-app/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/         # Routes Clerk
│   │   ├── invoices/     # Upload, analyze
│   │   └── carbon/       # Calculations
│   ├── dashboard/        # Dashboard page
│   ├── history/          # Historique page
│   ├── upload/           # Page upload
│   └── layout.tsx        # Root layout
├── components/            # React components
│   ├── ui/               # shadcn components
│   └── custom/           # Custom components
├── lib/                   # Utilities
│   ├── prisma.ts         # Prisma client
│   ├── openai.ts         # OpenAI client
│   └── tesseract.ts      # OCR setup
├── prisma/
│   └── schema.prisma     # Database schema
├── public/               # Static assets
├── types/                # TypeScript types
└── .env                  # Environment variables
```

---

## 5. API Endpoints

### Auth (Géré par Clerk)
- POST `/api/auth/sign-up`
- POST `/api/auth/sign-in`
- POST `/api/auth/sign-out`

### Invoices
- POST `/api/invoices` - Upload et création
- GET `/api/invoices` - Liste (pagination)
- GET `/api/invoices/:id` - Détail
- DELETE `/api/invoices/:id` - Suppression
- POST `/api/invoices/:id/analyze` - Lancer analyse

### Carbon
- GET `/api/carbon/summary` - Résumé dashboard
- GET `/api/carbon/history` - Historique 6 mois
- GET `/api/carbon/by-category` - Répartition

---

## 6. Interface Utilisateur

### Écrans MVP

1. **Landing Page** (simple)
   - Hero avec value proposition
   - CTA création compte
   - 3 features clés

2. **Sign Up / Login**
   - Formulaire minimal
   - Intégration Clerk

3. **Dashboard**
   - KPI mois en cours (kg CO2)
   - Graphique tendance (6 mois)
   - Graphique répartition (catégories)
   - CTA upload

4. **Upload**
   - Zone drag & drop
   - Preview fichier
   - Bouton analyser

5. **Résultat Analyse**
   - Résumé données extraites
   - Calcul CO2
   - Confirmer / corriger

6. **Historique**
   - Table liste factures
   - Filtres type/date
   - Pagination

### Wireframes (Description Textuelle)

**Dashboard:**
```
+------------------+
|  EcoTracker      |
|  [Déconnexion]   |
+------------------+
|                  |
|  Ce mois:        |
|  245 kg CO2      |
|  [Progress bar]  |
|                  |
|  [Graphique      |
|   tendance]      |
|                  |
|  [Camembert      |
|   catégories]    |
|                  |
|  [+ Scanner une  |
|   facture ]      |
+------------------+
|  Dernières       |
|  analyses        |
|  - EDF (45kg)    |
|  - Total (28kg)  |
+------------------+
```

---

## 7. Dépendances Externes

### Clés API Nécessaires
- OpenAI API key (GPT-4 Vision)
- Clerk API keys (Frontend + Backend)
- Supabase credentials

### Services à créer
- Compte OpenAI (pay-as-you-go, ~$50 crédit initial)
- Compte Clerk (free tier)
- Compte Supabase (free tier)
- Compte Vercel (free tier)

---

## 8. Estimation Charge Totale

| User Story | Heures |
|------------|--------|
| US-001: Auth | 4h |
| US-002: Upload | 4h |
| US-003: OCR | 6h |
| US-004: AI Analysis | 8h |
| US-005: Carbon Calc | 6h |
| US-006: Dashboard | 8h |
| US-007: History | 4h |
| US-008: Login/Logout | 3h |
| **Sous-total features** | **43h** |
| Setup projet & config | 8h |
| UI/UX polish | 8h |
| Tests & debug | 8h |
| Documentation | 3h |
| **TOTAL MVP** | **70h** |

**Planning:**
- À 20h/semaine (side project): 3,5 semaines
- À 40h/semaine (full time): 1,75 semaine

---

## 9. Définition de Done

Le MVP est considéré comme terminé quand:
- [ ] Toutes les US sont implémentées
- [ ] Tests manuels passent sur Chrome/Firefox/Safari
- [ ] Déployé sur Vercel (production)
- [ ] Au moins 10 factures réelles testées avec succès
- [ ] Temps scan < 30 secondes
- [ ] Exactitude données > 80% (vs saisie manuelle)

---

## 10. Prochaines Étapes

1. **Valider Phase 1** (interviews marché)
2. **Setup environnement** (créer comptes services)
3. **Initier développement** (projet Next.js)
4. **Itérer** par sprints de 1 semaine

---

## Document Versioning

| Version | Date | Auteur | Changements |
|---------|------|--------|-------------|
| 1.0 | 2025-01-08 | - | Création initiale |

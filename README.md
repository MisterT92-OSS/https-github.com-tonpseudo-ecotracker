# EcoTracker - Micro-SaaS Empreinte Carbone

## Concept
Outil web qui scanne automatiquement les factures (électricité, essence, achats) et calcule l'empreinte carbone perso/pro en temps réel.

## Différenciation
**UX "zéro effort"** - Lecture auto des factures (OCR + IA) vs saisie manuelle comme la concurrence.

## MVP Scope (2-3 mois)

### Phase 1 : Core (Semaine 1-2)
- [ ] Upload de factures (PDF/image)
- [ ] OCR basique (extraire montants et catégories)
- [ ] Base de données des facteurs d'émission
- [ ] Calcul empreinte carbone simple
- [ ] Dashboard basique

### Phase 2 : Smart (Semaine 3-4)
- [ ] Reconnaissance automatique du type de facture (EDF, Total, courses...)
- [ ] Extraction intelligentes des données (date, montant, kWh, litres...)
- [ ] Historique et tendances
- [ ] Export simple (PDF/CSV)

### Phase 3 : Polish (Semaine 5-8)
- [ ] Authentification utilisateur
- [ ] Mode freemium (3 scans/mois gratuit)
- [ ] Abonnement premium (illimité + insights)
- [ ] UI/UX soignée
- [ ] Landing page

### Phase 4 : Lancement (Semaine 9-12)
- [ ] Beta testeurs (20-50 personnes)
- [ ] Feedback et itérations
- [ ] Marketing de contenu
- [ ] Lancement public

## Stack Technique Proposée
- **Frontend**: Next.js + Tailwind + shadcn/ui
- **Backend**: Next.js API routes + Prisma
- **Base de données**: PostgreSQL (Supabase ou Railway)
- **Auth**: Clerk ou NextAuth
- **OCR**: Tesseract.js (gratuit) ou Google Vision API
- **IA extraction**: OpenAI GPT-4 Vision API (pour parser les factures)
- **Hébergement**: Vercel (frontend) + Railway/Supabase (DB)
- **Paiement**: Stripe

## Coût Mensuel Estimé (MVP)
- Vercel Pro : 20€/mois
- Supabase : 0€ (free tier suffisant pour démarrer)
- OpenAI API : ~10-30€/mois (selon usage)
- Stripe : pay-per-transaction (0% fixe)
- **Total ≈ 50€/mois**

## Business Model
- **Gratuit**: 3 factures/mois, calcul basique
- **Premium**: 9,99€/mois ou 89,90€/an
  - Factures illimitées
  - Insights et recommandations
  - Export détaillés
  - Multi-utilisateurs (mode pro)

## Concurrence à étudier
- Impact CO2 (WWF)
- Carbon Footprint Calculator
- Plan A
- Sweep (B2B)
- Greenly (B2B)

## Facteurs d'Émission (Base de données)
- Base Carbone® (ADEME) - open data
- Conversion kWh → CO2
- Conversion litres essence/gasoil → CO2
- Catégories de produits (alimentation, transport, logement...)

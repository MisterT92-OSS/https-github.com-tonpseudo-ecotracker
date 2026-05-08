# Plan d'Exécution Détaillé - EcoTracker

**Projet:** EcoTracker - Calculateur d'empreinte carbone automatisé  
**Date de début:** 2026-05-08  
**Durée estimée:** 90 jours  
**Statut actuel:** 🟢 Phase 2 en cours (Conception Technique)

---

## 📋 Table des Matières

1. [Résumé Exécutif](#résumé-exécutif)
2. [Phase 1: Validation Marché](#phase-1-validation-marché) ✅
3. [Phase 2: Conception Technique](#phase-2-conception-technique) 🔄
4. [Phase 3: Développement MVP](#phase-3-développement-mvp)
5. [Phase 4: Validation Produit](#phase-4-validation-produit)
6. [Phase 5: Lancement](#phase-5-lancement)
7. [Ressources et Budget](#ressources-et-budget)
8. [Risques et Mitigation](#risques-et-mitigation)

---

## Résumé Exécutif

### Concept
**EcoTracker** est un micro-SaaS qui calcule automatiquement l'empreinte carbone des particuliers et TPE via l'analyse OCR de leurs factures (EDF, Total, etc.), éliminant les questionnaires fastidieux des solutions existantes.

### Différenciation
- **UX:** 2 minutes vs 30 minutes (saisie manuelle)
- **Prix:** 9,99€/mois vs 3000€/an (solutions B2B)
- **Automatisation:** OCR + IA vs questionnaires

### Métiques Clés
| Métrique | Valeur |
|----------|--------|
| TAM Mondial | $12.2B (2024) |
| Taux de croissance | 16.7% CAGR |
| Concurrence directe | 0 (zone vide identifiée) |
| LTV/CAC | 13:1 |
| Break-even | 9 abonnés |

---

## Phase 1: Validation Marché (Jours 1-7) ✅

### Objectifs
- Analyser la concurrence
- Identifier la zone non servie
- Valider le besoin

### Livrables Produits
| Fichier | Description | Statut |
|---------|-------------|--------|
| MARKET_RESEARCH_COMPLETE.md | Analyse 10+ concurrents | ✅ |
| BUSINESS_MODEL.md | Économie (CAC, LTV, break-even) | ✅ |
| TEMPLATE_INTERVIEW.md | 4 templates interview | ✅ |
| INTERVIEW_TRACKER.md | Suivi contacts | ✅ |

### Résultats Clés
- ✅ **Zone vide confirmée:** Aucun concurrent B2C/TPE avec OCR
- ✅ **Pricing validé:** 300€-3000€/an B2B → 9,99€/mois B2C
- ✅ **Timing favorable:** Marché +13-17%/an

### Actions Restantes
- [ ] Réaliser 10 interviews (optionnel - validation via code rapide possible)

---

## Phase 2: Conception Technique (Jours 8-14) 🔄

### Objectifs
- Définir l'architecture technique
- Créer les spécifications détaillées
- Préparer l'environnement de développement

### Tâches par Jour

#### Jour 8 (08/05/2026) - Setup Initial
| Tâche | Temps | Responsable | Statut |
|-------|-------|-------------|--------|
| Création .env.example | 10 min | AI | ✅ |
| Schéma Prisma | 20 min | AI | ✅ |
| Facteurs d'émission ADEME | 15 min | AI | ✅ |
| Configuration libs (prisma.ts, openai.ts, tesseract.ts) | 30 min | AI | ✅ |

#### Jour 9-10 - Composants Core
| Tâche | Temps | Statut |
|-------|-------|--------|
| Composant upload facture (invoice-upload.tsx) | 45 min | ✅ |
| API route upload (/api/invoices/upload/route.ts) | 45 min | ✅ |
| Composants UI shadcn (button, card, progress, alert) | 30 min | ⏳ |
| Page upload (/app/upload/page.tsx) | 20 min | ⏳ |

#### Jour 11-12 - Dashboard & Historique
| Tâche | Temps | Statut |
|-------|-------|--------|
| API routes carbon (/api/carbon/summary.ts) | 30 min | ⏳ |
| Dashboard page (/app/dashboard/page.tsx) | 45 min | ⏳ |
| Historique page (/app/history/page.tsx) | 30 min | ⏳ |
| Graphiques (recharts) | 45 min | ⏳ |

#### Jour 13-14 - Auth & Polish
| Tâche | Temps | Statut |
|-------|-------|--------|
| Configuration Clerk (middleware.ts) | 20 min | ⏳ |
| Pages auth (sign-in, sign-up) | 30 min | ⏳ |
| Landing page | 45 min | ⏳ |
| Tests manuels | 60 min | ⏳ |

### Stack Technique
```
Frontend:     Next.js 14 + TypeScript + Tailwind + shadcn/ui
Backend:      Next.js API Routes
Database:     PostgreSQL (Supabase)
ORM:          Prisma
Auth:         Clerk
AI:           OpenAI GPT-4 Vision
OCR:          Tesseract.js
Storage:      Supabase Storage
Hosting:      Vercel
```

---

## Phase 3: Développement MVP (Jours 15-45)

### Objectifs
- Construire le produit fonctionnel
- Déployer en production
- Tester avec 20 beta testeurs

### Sprint 1: Fondations (Jours 15-21)
| Semaine | Tâches | Livrable |
|---------|--------|----------|
| Semaine 1 | Setup projet, DB, auth | Projet fonctionnel localement |

### Sprint 2: Core Feature (Jours 22-28)
| Semaine | Tâches | Livrable |
|---------|--------|----------|
| Semaine 2 | Upload, OCR, analyse IA | Scan facture fonctionnel |

### Sprint 3: Calcul & Dashboard (Jours 29-35)
| Semaine | Tâches | Livrable |
|---------|--------|----------|
| Semaine 3 | Facteurs ADEME, calcul CO2, dashboard | Dashboard avec données |

### Sprint 4: Polish (Jours 36-42)
| Semaine | Tâches | Livrable |
|---------|--------|----------|
| Semaine 4 | UI/UX, responsive, bugs | MVP testable |

### Sprint 5: Déploiement (Jours 43-45)
| Semaine | Tâches | Livrable |
|---------|--------|----------|
| Semaine 5 | Production Vercel, tests | MVP en ligne |

---

## Phase 4: Validation Produit (Jours 46-60)

### Objectifs
- Recruter 20 beta testeurs
- Collecter feedback
- Valider métriques clés

### Activités par Semaine

#### Semaine 7 (Jours 46-49) - Recrutement
- Créer landing page "Beta privée"
- Post LinkedIn/Twitter/Reddit
- Emails amis/réseau
- Objectif: 50 inscrits

#### Semaine 8 (Jours 50-56) - Test Beta
- Ouvrir accès à 20 testeurs
- Suivi usage (Mixpanel/PostHog)
- Questionnaire D7

#### Semaine 9 (Jours 57-60) - Analyse
- Synthese feedback
- Calcul métriques (activation, rétention)
- Itérations rapides

### Métriques à Valider
| Métrique | Seuil | Action si non atteint |
|----------|-------|----------------------|
| Activation | >60% | Simplifier onboarding |
| Rétention D7 | >40% | Ajouter valeur (tips) |
| NPS | >30 | Pivoter features |
| Intent to pay | >20% | Ajuster pricing |

---

## Phase 5: Lancement (Jours 61-90)

### Objectifs
- Lancer publiquement
- Acquérir premiers clients payants
- Atteindre €1k MRR

### Canal Acquisition
| Canal | Budget | KPI | Priorité |
|-------|--------|-----|----------|
| Product Hunt | 0€ | 500 upvotes | ⭐⭐⭐ |
| LinkedIn organique | 0€ | 10k impressions | ⭐⭐⭐ |
| SEO contenu | 0€ | 1k visites/mois | ⭐⭐ |
| Reddit r/ecologie | 0€ | 100 inscriptions | ⭐⭐⭐ |
| Ads (test) | €100 | €20 CAC | ⭐ |

### Objectifs Mensuels
| Mois | Utilisateurs Gratuit | Premium | MRR |
|------|---------------------|---------|-----|
| M7 (Lancement) | 500 | 10 | €100 |
| M8 | 1500 | 30 | €300 |
| M9 | 3000 | 60 | €600 |
| M10 | 5000 | 100 | €1,000 |
| M11 | 8000 | 160 | €1,600 |
| M12 | 12000 | 240 | €2,400 |

---

## Ressources et Budget

### Coûts de Développement
| Poste | Coût | Quand |
|-------|------|-------|
| Hébergement Vercel Pro | €20/mois | Mois 1-12 |
| Supabase (free tier) | €0 | Mois 1-12 |
| Clerk (free tier) | €0 | Mois 1-6 |
| OpenAI API | €20-50/mois | Mois 2-12 |
| Nom de domaine | €10/an | Mois 1 |
| **Total Année 1** | **~€400** | - |

### Temps Requis
| Phase | Heures | Semaines (20h/semaine) |
|-------|--------|---------------------|
| Phase 1 | 5h | - |
| Phase 2 | 20h | 1 |
| Phase 3 | 70h | 3.5 |
| Phase 4 | 20h | 1 |
| Phase 5 | 40h | 2 |
| **Total** | **155h** | **~8 semaines** |

---

## Risques et Mitigation

| Risque | Probabilité | Impact | Mitigation |
|--------|-------------|--------|------------|
| OCR peu fiable | Moyenne | Élevé | Fallback OpenAI Vision, tests variés |
| Concurrence descend sur B2C | Moyenne | Élevé | Speed to market, garde avance |
| Conversion <2% | Moyenne | Élevé | Pivot B2B ou usage-based |
| Churn élevé | Moyenne | Moyen | Améliorer valeur (recommandations) |
| CAC augmente | Faible | Moyen | Diversifier canaux |

---

## Prochaines Actions Immédiates

### Aujourd'hui (Jour 9 - 08/05)
- [ ] Installer composants shadcn (button, card, progress, alert)
- [ ] Créer page upload (/app/upload/page.tsx)
- [ ] Créer page dashboard (/app/dashboard/page.tsx)
- [ ] Lancer app localement (npm run dev)

### Cette Semaine (Jours 9-14)
- [ ] Terminer Phase 2 (conception technique)
- [ ] Débuter Phase 3 (développement)
- [ ] Créer comptes: OpenAI, Clerk, Supabase

### Prochaine Semaine (Jours 15-21)
- [ ] MVP fonctionnel (upload + OCR + calcul)
- [ ] Déploiement test Vercel

---

## Glossaire

| Terme | Définition |
|-------|------------|
| MVP | Minimum Viable Product - version minimal testable |
| OCR | Optical Character Recognition - reconnaissance texte image |
| CAC | Customer Acquisition Cost - coût acquisition client |
| LTV | Lifetime Value - valeur vie client |
| MRR | Monthly Recurring Revenue - revenu mensuel récurrent |
| ARR | Annual Recurring Revenue - revenu annuel récurrent |
| TAM | Total Addressable Market - marché total |
| SAM | Serviceable Addressable Market - marché adressable |
| SOM | Serviceable Obtainable Market - marché obtenable |

---

## Annuaire des Fichiers

```
eco-tracker/
├── DASHBOARD.md                    ← Suivi temps réel
├── PLAN_EXECUTION.md               ← Ce fichier
├── README.md                       ← Vision projet
├── MASTER_PLAN.md                  ← Plan 90 jours
├── BUSINESS_MODEL.md               ← Économie
├── MARKET_RESEARCH_COMPLETE.md     ← Concurrence
├── MVP_SPECIFICATION.md            ← Specs techniques
├── TEMPLATE_INTERVIEW.md           ← Templates interviews
├── INTERVIEW_TRACKER.md            ← Suivi interviews
├── .env.example                    ← Variables d'env
├── prisma/
│   └── schema.prisma               ← DB schema
├── src/
│   ├── lib/
│   │   ├── emission-factors.ts   ← Facteurs ADEME
│   │   ├── prisma.ts               ← Client Prisma
│   │   ├── openai.ts               ← Config OpenAI
│   │   └── tesseract.ts            ← Config OCR
│   ├── components/
│   │   └── upload/
│   │       └── invoice-upload.tsx  ← Composant upload
│   └── app/
│       └── api/
│           └── invoices/
│               └── upload/
│                   └── route.ts      ← API upload
└── app/                            ← Next.js app
    ├── src/
    │   ├── app/
    │   │   ├── layout.tsx
    │   │   ├── page.tsx
    │   │   └── globals.css
    │   └── components/
    │       └── ui/
    │           └── button.tsx
    └── package.json
```

---

## Contacts et Ressources

### Services
| Service | URL | Usage |
|---------|-----|-------|
| OpenAI | platform.openai.com | Analyse factures |
| Clerk | clerk.dev | Authentification |
| Supabase | supabase.io | Database + Storage |
| Vercel | vercel.com | Hosting |
| ADEME | data.ademe.fr | Facteurs d'émission |

### Documentation
| Ressource | URL |
|-----------|-----|
| Next.js | nextjs.org/docs |
| Prisma | prisma.io/docs |
| shadcn/ui | ui.shadcn.com |
| Clerk | clerk.com/docs |
| OpenAI | platform.openai.com/docs |

---

**Dernière mise à jour:** 2026-05-08 08:45:00 CET  
**Prochaine mise à jour:** Après complétion Phase 2 (Jour 14)

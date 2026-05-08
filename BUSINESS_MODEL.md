# Business Model - EcoTracker

Date: 2025-01-08
Status: Phase 1 - Hypothèses à valider

---

## 1. Proposition de Valeur

### Pour Particuliers
**Problème:** Calculer son empreinte carbone est long, fastidieux, et peu fiable avec les outils existants.
**Solution:** Scan automatique des factures pour calcul instantané et suivi dans le temps.
**Bénéfice:** Comprendre et réduire son impact écologique sans effort.

### Pour TPE/Auto-entrepreneurs
**Problème:** Les outils B2B sont trop chers et complexes pour une entreprise individuelle.
**Solution:** Outil simple, abordable, conforme obligations légales futures.
**Bénéfice:** Reporting écologique professionnel à moindre coût.

---

## 2. Modèle de Revenus

### Structure Freemium

| Plan | Prix | Limites | Cible |
|------|------|---------|-------|
| **Gratuit** | 0€ | 3 factures/mois, 1 mois historique, pas d'export | Découverte, usage léger |
| **Premium** | 9,99€/mois ou 89,90€/an | Illimité, historique illimité, exports, insights | Usage régulier |
| **Pro** | 29€/mois | Multi-utilisateurs, API accès, support prioritaire | TPE/PME |

### Projection Revenus (Année 1)

**Hypothèses:**
- Mois 1-3: 0 revenus (développement)
- Mois 4-6: Beta testeurs gratuits
- Mois 7-12: Croissance progressive

| Mois | Utilisateurs Gratuit | Premium (2% conversion) | Pro (0,1%) | MRR |
|------|---------------------|---------------------------|------------|-----|
| 6 | 500 | 10 | 0 | 100€ |
| 7 | 800 | 16 | 1 | 189€ |
| 8 | 1200 | 24 | 1 | 269€ |
| 9 | 1800 | 36 | 2 | 418€ |
| 10 | 2500 | 50 | 3 | 587€ |
| 11 | 3500 | 70 | 4 | 816€ |
| 12 | 5000 | 100 | 5 | 1,145€ |

**ARR Année 1:** ~€6,870 (moyenne des MRR × 12)

### Projection Revenus (Année 2 - Growth)

| Métrique | Valeur |
|----------|--------|
| Utilisateurs gratuits | 20,000 |
| Conversion premium | 3% |
| Abonnés premium | 600 |
| Churn mensuel | 5% |
| ARPU premium | 100€/an |
| **ARR Année 2** | **~€60,000** |

---

## 3. Unit Economics

### Coût d'Acquisition Client (CAC)

| Canal | Coût estimé | Volume potentiel |
|-------|-------------|------------------|
| SEO contenu | 0€ (temps) | 30% acquisitions |
| Product Hunt | 0€ | 20% acquisitions |
| LinkedIn organique | 0€ | 15% acquisitions |
| Referral (viralité) | 0€ | 20% acquisitions |
| Ads (test) | 50€/conversion | 15% acquisitions |

**CAC moyen estimé:** €10-20 (principalement coût temps)

### Lifetime Value (LTV)

**Hypothèses:**
- Prix moyen: €9,99/mois
- Churn mensuel: 5% (cohorte moyenne)
- Durée de vie moyenne: 20 mois

**Calcul LTV:**
- LTV = ARPU × (1 / churn rate)
- LTV = €9,99 × (1 / 0,05) = €199,80

### Ratio LTV/CAC

**LTV/CAC = €199,80 / €15 = 13:1**

**Analyse:** Ratio excellent (>3:1 est considéré bon). Le modèle est économiquement viable.

---

## 4. Structure des Coûts

### Coûts Fixes Mensuels (MVP)

| Poste | Coût mensuel |
|-------|--------------|
| Hébergement Vercel | €20 |
| Base de données Supabase | €0 (free tier) |
| Auth Clerk | €0 (jusqu'à 10k users) |
| Stockage Cloudflare R2 | €0 (10GB free) |
| API OpenAI (OCR) | €20-50 (variable) |
| Stripe (transactions) | % sur revenus (0,5% + 0,25€) |
| **Total fixes** | **€40-70** |

### Coûts Variables

| Élément | Coût unitaire |
|---------|---------------|
| Nouveau user (stockage, auth) | €0,01 |
| Scan facture (OpenAI API) | €0,05-0,10 |
| Support client (estimation temps) | €2/user/mois (si support actif) |

### Break-even Analysis

**Seuil de rentabilité:**
- Coûts fixes: €70/mois
- MRR nécessaire: €70 / (1 - 0,20 chargement) = €87,50/mois
- **Nombre abonnés pour rentable:** 9 abonnés premium

---

## 5. Scénarios

### Scénario Pessimiste
- Conversion 1%
- Churn 10%/mois
- CAC €30
- Résultat Année 1: €3,000 ARR
- **Verdict:** Viable comme side project, pas comme revenu principal

### Scénario Réaliste
- Conversion 2-3%
- Churn 5%/mois
- CAC €15
- Résultat Année 1: €6,000-10,000 ARR
- **Verdict:** Complément de revenu, potentiel à horizon 2-3 ans

### Scénario Optimiste
- Conversion 5%
- Churn 3%/mois
- Viralité (referral 0.3)
- Résultat Année 1: €25,000+ ARR
- **Verdict:** Potentiel salaire à temps plein, levée possible

---

## 6. Pricing Strategy

### Positionnement Prix

| Concurrent | Prix | Notre position |
|------------|------|----------------|
| Impact CO2 (ADEME) | Gratuit | Gratuit aussi (freemium) |
| MyCO2 | €15-30/an | Plus cher (plus value) |
| Greenly | €300-600/an | Bien moins cher (B2C vs B2B) |

**Stratégie:** Premium pricing par rapport aux outils basiques, mass market par rapport aux tools B2B.

### Tests Pricing Phase 4

Hypothèses à tester:
- [ ] Sensibilité prix (test €7,99 vs €9,99 vs €12,99)
- [ ] Préférence mensuel vs annuel (escompte annuel 25%)
- [ ] Willingness to pay différence B2C vs B2B

### Psychologie Prix

- **Ancrage:** Plan gratuit (3 factures) crée habitude, frustration = conversion
- **Comparaison:** €9,99/mois ≈ 2 cafés = mentalité "abordable"
- **Annual:** Économie 25% = incitation engagement long terme

---

## 7. Risques Business Model

| Risque | Probabilité | Impact | Mitigation |
|--------|-------------|--------|------------|
| Conversion < 1% | Moyen | Élevé | Pivot freemium → usage based? |
| Churn élevé (>10%) | Moyen | Élevé | Améliorer valeur (insights, recommandations) |
| CAC augmente | Faible | Moyen | Diversifier canaux acquisition |
| Prix trop bas | Faible | Moyen | A/B test, segmentation |
| Concurrence baisse prix | Moyen | Moyen | Différenciation UX, pas guerre prix |

---

## 8. Métriques Clés à Suivre

### North Star Metric
**"Tonnes CO2 suivies par utilisateurs actifs"**
- Indique valeur réelle créée
- Correle avec rétention

### KPIs Mensuels

| Métrique | Cible Mois 6 | Cible Mois 12 |
|----------|--------------|---------------|
| Inscriptions | 500 | 5,000 |
| Activation (1ère facture) | 60% | 65% |
| Conversion free→paid | 2% | 3% |
| Churn mensuel | <8% | <5% |
| NPS | >20 | >40 |
| CAC | <€25 | <€20 |
| LTV | >€100 | >€150 |
| LTV/CAC | >4 | >8 |

---

## 9. Validation Phase 1

### Questions à valider via interviews
- [ ] Quel prix maximum seriez-vous prêt à payer pour ce service?
- [ ] Préférez-vous abonnement mensuel ou achat définitif?
- [ ] Quelle fréquence utiliseriez-vous ce service?
- [ ] Que faîtes-vous actuellement pour suivre votre empreinte?

### Tests Phase 4 (Beta)
- [ ] Pricing page A/B test
- [ ] Offre promotionnelle launch (50% 3 premiers mois)
- [ ] Survey willingness to pay

---

## 10. Conclusion Business Model

### Forces
- LTV/CAC favorable (13:1)
- Break-even rapide (9 clients)
- Coûts fixes très bas
- Scalable (marges élevées si traction)

### Faiblesses
- Dépendant conversion freemium→paid
- Marché B2C écolo = niche (taille limitée)
- Acquisition organique incertaine

### Recommandation
Modèle viable économiquement si:
1. Conversion ≥ 2% atteinte
2. Churn ≤ 5% maintenu
3. CAC contenue sous €20

Sinon: pivoter vers B2B (plus cher, CAC plus élevé mais LTV plus haut)

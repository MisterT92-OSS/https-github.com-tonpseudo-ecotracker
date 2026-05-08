# EcoTracker - Plan d'Exécution Maître

## Structure Globale

```
PHASE 1: Validation Marché (Jours 1-7)
    ↓
PHASE 2: Conception Technique (Jours 8-14)
    ↓
PHASE 3: Développement MVP (Jours 15-45)
    ↓
PHASE 4: Validation Produit (Jours 46-60)
    ↓
PHASE 5: Lancement (Jours 61-90)
```

---

## PHASE 1: Validation Marché (Jours 1-7)

### Objectif
Vérifier l'existence d'une demande réelle avant investissement technique.

### Livrables
1. Analyse concurrentielle documentée
2. Interviews potentiels utilisateurs (n=10)
3. Validation problème/solution
4. Décision GO / NO-GO

### Tâches Séquentielles

| Jour | Tâche | Durée | Output |
|------|-------|-------|--------|
| 1 | Identifier 10 produits concurrents | 4h | Liste avec URL, pricing, features |
| 2 | Analyser forces/faiblesses | 4h | Matrice comparative |
| 3 | Calculer TAM/SAM/SOM | 2h | Chiffres marché |
| 4-5 | Contacter 20 personnes pour interviews | 4h | 10 rendez-vous confirmés |
| 6-7 | Réaliser interviews + synthèse | 4h | Rapport validation |

### Critère de passage Phase 2
- Minimum 7/10 interviews confirment le problème
- Identification d'un angle différenciant validé
- Compréhension claire de qui paie et pourquoi

---

## PHASE 2: Conception Technique (Jours 8-14)

### Objectif
Définir précisément ce qui sera construit (scope MVP).

### Livrables
1. Spécifications fonctionnelles
2. Architecture technique validée
3. Plan de développement détaillé
4. Budget révisé

### Tâches Séquentielles

| Jour | Tâche | Durée | Output |
|------|-------|-------|--------|
| 8 | Définir user stories MVP | 3h | 5-7 stories priorisées |
| 9 | Choisir stack technique | 2h | Decision documentée |
| 10 | Modéliser base de données | 3h | Schéma Prisma |
| 11 | Définir API endpoints | 2h | Liste endpoints + payload |
| 12 | Créer wireframes écrans | 4h | 3-4 écrans clés (Figma ou papier) |
| 13 | Estimation charges | 2h | Breakdown heures par feature |
| 14 | Révision GO/NO-GO | 1h | Decision documentée |

### Critère de passage Phase 3
- Scope MVP tient en 120-150 heures de dev
- Architecture validée (pas de blocages techniques identifiés)
- Budget confirmé (reste sous 500€ de dépenses)

---

## PHASE 3: Développement MVP (Jours 15-45)

### Objectif
Produit fonctionnel testable par des utilisateurs réels.

### Livrables
1. Application web déployée
2. Authentification utilisateurs
3. Upload + OCR fonctionnel
4. Calcul empreinte carbone
5. Dashboard basique

### Sprints

**Sprint 1 (Jours 15-21): Fondations**
- Setup projet Next.js
- Database + auth
- Upload fichiers

**Sprint 2 (Jours 22-28): OCR & Extraction**
- Intégration Tesseract.js
- Test OCR factures réelles
- Fallback API OpenAI si nécessaire

**Sprint 3 (Jours 29-35): Logique Métier**
- Import base facteurs émission ADEME
- Algorithmes calcul CO2
- Stockage résultats

**Sprint 4 (Jours 36-42): Interface**
- Dashboard utilisateur
- Historique scans
- Responsive design

**Sprint 5 (Jours 43-45): Stabilisation**
- Correction bugs
- Performance
- Déploiement production

### Critère de passage Phase 4
- Application stable, sans crash majeur
- Temps de scan < 30 secondes
- Exactitude calcul CO2 > 90% vs manuel

---

## PHASE 4: Validation Produit (Jours 46-60)

### Objectif
Vérifier que le produit résout le problème et que des gens paieraient.

### Livrables
1. 20 beta testeurs ayant utilisé le produit
2. Feedback qualitatif et quantitatif
3. Taux conversion freemium/premium estimé
4. Itérations produit

### Tâches

| Période | Tâche | Output |
|---------|-------|--------|
| 46-48 | Recrutement beta testeurs | 30 inscrits |
| 49-56 | Phase test (1 semaine) | Données usage |
| 57-58 | Interviews feedback | Synthesis insights |
| 59-60 | Itérations rapides | Corrections déployées |

### Critère de passage Phase 5
- Taux d'activation > 60% (uploadent au moins 1 facture)
- Taux rétention jour 7 > 40%
- Intention paiement > 20%
- Net Promoter Score > 30

---

## PHASE 5: Lancement (Jours 61-90)

### Objectif
Acquisition premiers clients payants et traction initiale.

### Livrables
1. Landing page optimisée
2. Canal acquisition principal identifié
3. Premiers revenus (objectif: 10 abonnés premium)
4. Métriques de cohorte établies

### Séquences

**Semaine 9: Préparation**
- Landing page
- Setup analytics (Google Analytics + Mixpanel)
- Pricing page
- Support/FAQ

**Semaine 10-11: Soft Launch**
- Product Hunt
- Forums écolo (communautés Reddit, Facebook)
- LinkedIn posts personnels
- Objectif: 100 inscriptions

**Semaine 12: Optimisation**
- Analyse funnel conversion
- A/B test pricing page
- Itération messaging
- Objectif: 10 conversions premium

---

## Indicateurs de Suivi

### Phase 3 (Dev)
- Velocity: story points/semaine
- Bug count
- Test coverage

### Phase 4 (Validation)
- Activation rate
- Retention D7, D30
- NPS
- Intent to pay

### Phase 5 (Lancement)
- CAC (Customer Acquisition Cost)
- Conversion rate free → paid
- MRR (Monthly Recurring Revenue)
- Churn rate mensuel

---

## Points de Décision (Kill Criteria)

À chaque phase, évaluer si on continue ou arrête:

**Phase 1:** Si < 5/10 confirment le problème → STOP
**Phase 2:** Si estimation > 200h dev → STOP ou réduire scope
**Phase 3:** Si pas de solution OCR viable → PIVOTER (manuel?)
**Phase 4:** Si activation < 30% → PIVOTER
**Phase 5:** Si CAC > LTV après 4 semaines → PIVOTER

---

## Ressources Requises

### Humaines
- 1 développeur full-stack (toi)
- 1 designer (optionnel, peut utiliser templates)
- 1 copywriter (to pour MVP, freelance pour scale)

### Financières
- Phase 1: 0€
- Phase 2: 0€
- Phase 3: ~150€ (API, hosting)
- Phase 4: 0€
- Phase 5: ~100€ (outils marketing)

### Temporelles
- Total MVP: 300-350 heures sur 45 jours
- Moyenne: 8h/jour (temps plein) ou 15h/semaine (side project)

---

## Prochaine Action Requise

**Phase 1, Jour 1:** Analyse concurrentielle

Action immédiate: Créer tableau des 10 principaux concurrents directs et indirects.

Voir fichier: MARKET_RESEARCH.md

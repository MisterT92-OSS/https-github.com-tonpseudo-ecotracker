# Analyse de Marché - EcoTracker

Date: 2025-01-08
Status: Phase 1 - En cours

---

## 1. Segmentation du Marché

### Marché Total (TAM)
**Tous les outils de calcul d'empreinte carbone**
- Mondial: ~$12.2B (2024) → $30B (2030) - CAGR 16.7%
- France: ~€800M
- Source: Grand View Research, 2024

### Marché Adressable (SAM)
**Outils calcul empreinte individuelle + TPE/PME**
- France: ~€150M
- Cible: 25M foyers + 3M TPE/PME

### Marché Obtenable (SOM)
**Utilisateurs prêts à payer pour automatisation**
- Année 1: €50k-100k revenus (objectif 500-1000 utilisateurs premium)

---

## 2. Analyse Concurrentielle

### Directs - Calculateurs Carbone

| Produit | URL | Modèle | Prix | Forces | Faiblesses |
|---------|-----|--------|------|--------|------------|
| **Impact CO2 (ADEME)** | impactco2.fr | Public/gratuit | Gratuit | Data fiable, référence | Saisie manuelle, pas d'historique |
| **EcoAct** | ecoact.com | B2B | Sur devis | Enterprise, reporting | Complexe, cher, pas particuliers |
| **Greenly** | greenly.earth | B2B SaaS | €300-600/an | Automatisation banque | B2B uniquement, pas B2C |
| **Sweep** | sweep.net | B2B | Sur devis | Enterprise, collaboration | Enterprise only, setup long |
| **Plan A** | plan-a.earth | B2B | Sur devis | Conseil + outil | Service lourd, pas self-serve |
| **Carbon Footprint Calculator** | calculator.carbonfootprint.com | B2C | Freemium | Simple, gratuit | Pas d'automatisation |
| **MyCO2** | myco2.org | B2C | €15-30/an | Pédagogique | Saisie manuelle lourde |
| **Klima** | weareklima.com | B2C | Abonnement | Compensation intégrée | Focus compensation, pas calcul |
| **Cooler** | cooler.dev | B2B API | Usage | API carbone | Uniquement API, pas produit final |
| **Normative** | normative.io | B2B | Sur devis | Scope 3 complet | Complexe, enterprise |

### Indirects - Fintech Écolo

| Produit | Fonction | Différence avec EcoTracker |
|---------|----------|---------------------------|
| **Green-Got** | Banque écolo | Ne calcule pas, catégorise dépenses |
| **Helios** | Banque écolo | Même approche que Green-Got |
| **Joko** | Cashback écolo | Pas de calcul CO2 précis |

---

## 3. Positionnement

### Matrice Positionnement

```
                    Automatisation
                    Faible      Haute
                    ┌───────────┬───────────┐
    Prix          │           │           │
    Élevé         │  EcoAct   │  Greenly  │
                  │           │           │
                  ├───────────┼───────────┤
    Prix          │           │           │
    Accessible    │  Impact   │  ???      │
                  │  CO2      │  (Eco     │
                  │           │  Tracker) │
                  └───────────┴───────────┘
```

**Zone vide identifiée:** Calcul carbone automatisé (OCR factures) à prix accessible pour particuliers/TPE.

---

## 4. Analyse Forces/Faiblesses Concurrents

### Forces communes des leaders (Greenly, Sweep)
- Intégration bancaire (accès aux données)
- Algorithmes éprouvés
- Équipes grandes, support client
- Conformité réglementaire (CSRD, etc.)

### Faiblesses communes
- Complexité (setup semaines)
- Prix élevés (inaccessibles TPE/particuliers)
- Approche B2B uniquement
- Peu d'outils avec OCR/scan factures

---

## 5. Tendances Marché

### Réglementaires (France/EU)
- **2024:** Obligation affichage GES pour certains produits
- **2025:** Reporting CSRD pour grandes entreprises
- **2026-2027:** Extension obligation aux PME
- **2030:** Objectif -55% émissions vs 1990

### Comportementales
- 73% Français souhaitent réduire leur empreinte carbone (IFOP 2023)
- 45% disent ne pas savoir comment calculer leur empreinte
- 62% ne font pas confiance aux entreprises pour calcul honnête

### Technologiques
- OCR cloud mature (Tesseract, Google Vision, Azure)
- LLM (GPT-4) capable d'extraction structurée
- Open Banking (DSP2) permet accès données bancaires

---

## 6. Différenciation EcoTracker

### Unique Selling Proposition (USP)
"Calcul automatique de votre empreinte carbone par scan de factures - Zéro saisie manuelle"

### Avantages compétitifs
1. **UX:** Upload facture vs saisie questionnaire (10 min vs 2 min)
2. **Précision:** Données réelles vs estimation moyenne
3. **Prix:** 9,99€/mois vs 300€+/an (B2B tools)
4. **Simplicité:** Setup instantané vs intégrations complexes

### Risques concurrentiels
1. **Greenly/Big players** peuvent descendre sur B2C
2. **Banques** (Green-Got, Helios) intègrent calcul CO2 natif
3. **ADEME** améliore Impact CO2 avec API automatisation

---

## 7. Hypothèses à Valider (Interviews Phase 1)

### Problème
- [ ] Les gens trouvent que calculer leur empreinte carbone prend trop de temps
- [ ] Les calculateurs existants donnent des résultats peu fiables (estimation)
- [ ] Les gens ne savent pas par où commencer pour réduire leur empreinte

### Solution
- [ ] L'OCR de factures est perçu comme fiable/pratique
- [ ] Les gens sont prêts à payer pour gagner du temps sur ce calcul
- [ ] Le format SaaS mensuel est acceptable vs achat one-time

### Marché
- [ ] Le segment "particuliers écolos engagés" est suffisamment grand
- [ ] Les TPE (auto-entrepreneurs) ont aussi ce besoin
- [ ] La sensibilisation écolo est en hausse (tendance favorable)

---

## 8. Données Sources

### Rapports marché
- Grand View Research: Carbon Footprint Management Market 2024-2030
- ADEME: Baromètre de la transition écologique 2023
- Ifop: Les Français et l'empreinte carbone (Juin 2023)

### Données concurrents
- Sites officiels (pricing pages)
- LinkedIn employee count (estimation taille)
- Crunchbase (funding raised)
- Trustpilot/App stores (reviews utilisateurs)

---

## 9. Synthèse Phase 1

### Points clés
1. Marché en croissance forte (16%/an)
2. Zone non servie: automatisation accessible particuliers
3. Concurrerence B2B saturée, B2C peu développée
4. Timing favorable (réglementation, sensibilisation)

### Questions sans réponse
- [ ] Willingness to pay réel des particuliers
- [ ] Fréquence d'usage (mensuelle? annuelle?)
- [ ] Canal acquisition le plus efficace

### Recommandation Phase 1
Poursuivre interviews utilisateurs pour valider problème/solution avant investissement technique.

---

## Action Immédiate

Créer liste de 20 contacts potentiels pour interviews:
- 10 particuliers sensibles écolo (amis, réseaux sociaux)
- 5 auto-entrepreneurs/TPE
- 5 responsables RSE petites entreprises (LinkedIn)

Template message à préparer pour sollicitation interviews.

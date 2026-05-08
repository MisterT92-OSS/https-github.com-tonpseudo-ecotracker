# EcoTracker - Micro-SaaS Empreinte Carbone

**Version:** 100% Gratuite (Ollama + SQLite + NextAuth)  
**Statut:** ✅ Prêt à l'emploi  
**Coût:** 0€

---

## 🚀 Démarrage Rapide (5 minutes)

### 1. Installer Ollama (LLM local)
```bash
# macOS
brew install ollama
ollama serve

# Linux
curl -fsSL https://ollama.com/install.sh | sh
ollama serve
```

### 2. Télécharger le modèle
```bash
ollama pull llava
```

### 3. Configurer l'app
```bash
cd eco-tracker/app
cp .env.example .env.local
# Éditez .env.local avec vos valeurs
```

### 4. Installer les dépendances
```bash
npm install
npx prisma migrate dev --name init
```

### 5. Lancer
```bash
npm run dev
# Ouvrez: http://localhost:3000
```

---

## 📚 Documentation

- **[INSTALLATION.md](INSTALLATION.md)** - Guide complet pas à pas
- **[PLAN_EXECUTION.md](PLAN_EXECUTION.md)** - Plan détaillé 90 jours
- **[MARKET_RESEARCH_COMPLETE.md](MARKET_RESEARCH_COMPLETE.md)** - Analyse marché
- **[BUSINESS_MODEL.md](BUSINESS_MODEL.md)** - Économie du projet

---

## ✨ Fonctionnalités

- ✅ Upload de factures (drag & drop)
- ✅ Analyse IA automatique (Ollama local)
- ✅ Calcul empreinte carbone (facteurs ADEME)
- ✅ Dashboard personnel
- ✅ Authentification sécurisée
- ✅ 100% gratuit et privé

---

## 🛠️ Stack Technique

| Composant | Technologie | Coût |
|-----------|-------------|------|
| Frontend | Next.js 14 + TypeScript | 0€ |
| Styling | Tailwind + shadcn/ui | 0€ |
| Database | SQLite (local) | 0€ |
| Auth | NextAuth.js | 0€ |
| IA/LLM | Ollama (llava local) | 0€ |
| OCR | Tesseract.js | 0€ |

**Total mensuel: 0€**

---

## 📊 Architecture

```
Next.js App (localhost:3000)
    ├── Frontend (React/TypeScript)
    ├── API Routes
    │   ├── /api/auth/* (NextAuth)
    │   ├── /api/invoices/upload (OCR + Ollama)
    │   └── /api/carbon/summary
    ├── Database (SQLite local)
    └── Ollama (localhost:11434)
```

---

## 🎯 Prochaines Étapes

1. **Tester l'app** localement
2. **Uploader vraies factures** (EDF, Total...)
3. **Valider le calcul CO2**
4. **Améliorer** selon feedback
5. **Déployer** (optionnel - Vercel gratuit)

---

## 📞 Support

Voir [INSTALLATION.md](INSTALLATION.md) pour le dépannage.

---

**Créé:** 2026-05-08  
**Licence:** MIT (open source)

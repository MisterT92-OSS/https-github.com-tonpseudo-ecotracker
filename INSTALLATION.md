# Guide d'Installation - EcoTracker (Version 100% Gratuite)

**Date:** 2026-05-08  
**Configuration:** Ollama + SQLite + NextAuth  
**Coût total:** 0€

---

## 📋 Prérequis

- **Mac/PC:** 8GB+ RAM recommandé
- **OS:** macOS, Linux, ou Windows (WSL2)
- **Node.js:** v18+ (vérifier avec `node --version`)
- **npm:** v9+ (vient avec Node.js)
- **Homebrew** (macOS uniquement, pour installer Ollama)

---

## 🚀 Installation Rapide (5 étapes)

### Étape 1: Installer Ollama (2 min)

**macOS:**
```bash
brew install ollama
ollama serve
```

**Linux:**
```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama serve
```

**Vérification:**
Ouvrez un nouveau terminal et tapez:
```bash
curl http://localhost:11434/api/tags
```

Vous devriez voir une réponse JSON (même vide).

---

### Étape 2: Télécharger le modèle LLM (3 min)

**Nouveau terminal** (gardez `ollama serve` qui tourne):

```bash
# Modèle vision pour analyser les images
ollama pull llava

# Vérification
ollama list
```

> **Note:** Le téléchargement fait ~4.5GB. Première fois uniquement.

---

### Étape 3: Configurer l'environnement (2 min)

```bash
# Allez dans le projet
cd /Users/toufiksalem/.openclaw/workspace/eco-tracker/app

# Créez le fichier .env.local
cp .env.example .env.local

# Générez une clé secrète pour NextAuth
openssl rand -base64 32

# Copiez cette clé et collez-la dans .env.local:
# NEXTAUTH_SECRET="votre-cle-generee-ici"
```

---

### Étape 4: Installer les dépendances (3 min)

```bash
# Dans le dossier app/
npm install

# Vérifier que tout est installé
ls node_modules | head -10
```

---

### Étape 5: Initialiser la base de données (1 min)

```bash
# Créer la base SQLite et appliquer les migrations
npx prisma migrate dev --name init

# Vérification - le fichier dev.db doit exister
ls -la *.db
```

---

## 🎉 Lancer l'Application

**Terminal 1** (Ollama - doit tourner en permanence):
```bash
ollama serve
```

**Terminal 2** (Application Next.js):
```bash
cd /Users/toufiksalem/.openclaw/workspace/eco-tracker/app
npm run dev
```

**Accès:**
- Ouvrez votre navigateur: http://localhost:3000
- Créez un compte: http://localhost:3000/register
- Dashboard: http://localhost:3000/dashboard

---

## 🧪 Tester le Fonctionnement

### 1. Créer un compte
- Allez sur http://localhost:3000/register
- Remplissez email + mot de passe (8+ caractères)
- Validez

### 2. Uploader une facture test
- Allez sur http://localhost:3000/upload
- Téléchargez une image test (facture EDF, ticket essence...)
- Cliquez "Analyser"

### 3. Vérifier le résultat
- Le traitement prend 10-30 secondes (Ollama est plus lent que OpenAI)
- Vérifiez le dashboard: http://localhost:3000/dashboard
- Vous devriez voir le calcul CO2

---

## 🛠️ Dépannage

### Erreur: "Ollama is not running"
**Solution:** Assurez-vous que `ollama serve` tourne dans un terminal.

### Erreur: "llava model not found"
**Solution:**
```bash
ollama pull llava
```

### Erreur: "Database does not exist"
**Solution:**
```bash
npx prisma migrate dev --name init
```

### Erreur: "Module not found"
**Solution:**
```bash
npm install
```

### L'analyse prend trop de temps
**Normal:** Ollama local est 5-10x plus lent que OpenAI cloud. Première analyse = ~30s, suivantes = ~10s.

---

## 📊 Architecture Version Gratuite

```
┌─────────────────┐
│   Next.js App   │  ← Frontend + API
│   (Port 3000)   │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼────┐ ┌──▼──────────┐
│SQLite  │ │  Ollama     │
│(Local) │ │  (Port 11434)│
└────────┘ └─────────────┘

Coût total: 0€
```

---

## 🔄 Passer en Production (Optionnel)

Si vous voulez déployer plus tard:

1. **Remplacez SQLite par PostgreSQL** (Supabase gratuit)
2. **Option: Gardez Ollama** (si serveur puissant) ou **retournez à OpenAI** (plus rapide)
3. **Déployez sur Vercel** (hobby tier gratuit)

---

## 📞 Support

**Documentation:**
- Next.js: https://nextjs.org/docs
- Ollama: https://github.com/ollama/ollama
- Prisma: https://prisma.io/docs

**Problèmes courants:** Voir section Dépannage ci-dessus.

---

**Généré:** 2026-05-08 09:31:00 CET

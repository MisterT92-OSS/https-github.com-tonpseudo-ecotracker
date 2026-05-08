# Actions à Réaliser par TOI - Déploiement EcoTracker

**Date:** 2026-05-08 09:37  
**Important:** Je n'ai PAS accès à tes comptes. Tu dois faire ces étapes toi-même.

---

## 🚫 Ce que je NE PEUX PAS faire

| Action | Pourquoi je ne peux pas |
|--------|------------------------|
| Créer compte Render | Besoin de TON email/vérification |
| Connecter GitHub | Besoin de TON autorisation OAuth |
| Générer clés API | Secrets personnels, je ne les vois pas |
| Pusher sur GitHub | Besoin de TES credentials Git |
| Démarrer serveur | Je n'ai pas accès à tes machines |

---

## ✅ Ce que TU dois faire (étape par étape)

### ÉTAPE 0: Pousser sur GitHub (5 min)
**Actions:**
```bash
# Dans ton terminal
cd /Users/toufiksalem/.openclaw/workspace/eco-tracker

# Initialiser repo Git
git init
git add .
git commit -m "Initial commit - EcoTracker ready"

# Créer repo sur GitHub
git remote add origin https://github.com/TON_USERNAME/ecotracker.git
git branch -M main
git push -u origin main
```
**Temps:** 5 minutes  
**Résultat:** Code sur GitHub

---

### ÉTAPE 1: Créer compte Render (2 min)
**Actions:**
1. Ouvrir https://render.com
2. Click "Sign Up with GitHub"
3. Autoriser l'accès

**Temps:** 2 minutes  
**Résultat:** Compte Render actif

---

### ÉTAPE 2: Créer Web Service (3 min)
**Actions:**
1. Dashboard Render → "New +" → "Web Service"
2. Sélectionner repo "ecotracker"
3. Remplir:
   - Name: `ecotracker`
   - Root Directory: `app`
   - Runtime: `Node`
   - Build Command: `npm install && npx prisma migrate deploy && npm run build`
   - Start Command: `npm start`
   - Plan: `Free`
4. Click "Create Web Service"

**Temps:** 3 minutes  
**Résultat:** Service créé, build commence

---

### ÉTAPE 3: Variables d'environnement (2 min)
**Actions:**
1. Section "Environment" dans Render
2. Ajouter ces variables:
   ```
   NODE_ENV = production
   DATABASE_URL = file:./data/prod.db
   OLLAMA_BASE_URL = http://localhost:11434
   NEXTAUTH_SECRET = [générer avec: openssl rand -base64 32]
   NEXTAUTH_URL = [laisser vide pour l'instant]
   ```

**Temps:** 2 minutes  
**Résultat:** Config sécurisée

---

### ÉTAPE 4: Ajouter Disk (1 min)
**Actions:**
1. Section "Disks" → "Add Disk"
2. Name: `data`
3. Mount Path: `/opt/render/project/src/data`
4. Size: `1 GB`
5. Save

**Temps:** 1 minute  
**Résultat:** Stockage persistant

---

### ÉTAPE 5: Attendre build (5-10 min)
**Actions:**
1. Regarder les logs de build
2. Attendre "Your service is live"
3. Noter l'URL: `https://ecotracker-xxx.onrender.com`

**Temps:** 5-10 minutes (automatique)  
**Résultat:** App déployée

---

### ÉTAPE 6: Mettre à jour NEXTAUTH_URL (1 min)
**Actions:**
1. Retourner dans Environment Variables
2. Mettre NEXTAUTH_URL = ton URL exacte
3. Save → Redéploiement (1 min)

**Temps:** 1 minute  
**Résultat:** Auth fonctionnelle

---

### ÉTAPE 7: Installer Ollama (CRITIQUE) (5 min)
**Actions:**
1. Dans Render Dashboard, click "Shell" (icône terminal)
2. Taper ces commandes UNE PAR UNE:
   ```bash
   curl -fsSL https://ollama.com/install.sh | sh
   ollama serve &
   sleep 10
   ollama pull llava
   ollama list
   ```
3. Vérifier que `llava:latest` apparaît

**Temps:** 5 minutes  
**Résultat:** IA fonctionnelle

---

### ÉTAPE 8: Tester (2 min)
**Actions:**
1. Ouvrir l'URL dans navigateur
2. Créer compte test
3. Uploader image test
4. Vérifier dashboard

**Temps:** 2 minutes  
**Résultat:** ✅ APP EN LIGNE

---

## ⏱️ Temps Total

| Étapes | Temps |
|--------|-------|
| 0-7 | ~25 minutes |
| 8 (test) | ~2 minutes |
| **TOTAL** | **~30 minutes** |

---

## 🆘 Si tu bloques

**Envoie-moi:**
1. Numéro de l'étape où tu es bloqué
2. Message d'erreur EXACT (copier-coller)
3. Screenshot si possible

**Je peux t'aider avec:**
- Expliquer un message d'erreur
- Corriger la configuration
- Donner commandes alternatives

**Je ne peux PAS:**
- Me connecter à tes comptes
- Faire les clics à ta place
- Voir tes écrans

---

## 🎯 Objectif Final

**URL fonctionnelle:** `https://ecotracker-xxx.onrender.com`

**Tu sauras que c'est réussi quand:**
- Tu vois la page EcoTracker
- Tu peux créer un compte
- Tu uploades une image et vois le résultat

---

**Prêt à commencer ?** Commence par ÉTAPE 0 (push GitHub).

**Généré:** 2026-05-08 09:37:00 CET

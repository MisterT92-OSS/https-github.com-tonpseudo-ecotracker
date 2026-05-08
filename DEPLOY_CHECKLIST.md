# Checklist Déploiement Render.com - EcoTracker

**Statut:** 🚀 PRÊT AU DÉPLOIEMENT  
**Coût:** 0€  
**Temps estimé:** 10 minutes

---

## ✅ PRÉ-REQUIS (À faire avant)

- [ ] Compte GitHub avec le repo `eco-tracker` pushé
- [ ] Navigateur web ouvert

---

## 🚀 ÉTAPES DÉPLOIEMENT

### 1. Créer Compte Render (2 min)
```
→ https://render.com
→ "Sign Up" → "Sign Up with GitHub"
→ Autorisez Render à accéder à vos repos
```

### 2. Créer Web Service (3 min)
```
Dashboard Render → "New +" → "Web Service"
→ Sélectionnez votre repo "eco-tracker"
→ Configurez:
   Name:                ecotracker
   Root Directory:      app
   Runtime:             Node
   Build Command:       npm install && npx prisma migrate deploy && npm run build
   Start Command:       npm start
   Plan:                Free
→ Click "Create Web Service"
```

### 3. Ajouter Variables d'Environnement (2 min)
```
Section "Environment":
→ Click "Add Environment Variable"

Ajoutez ces 5 variables:

1. NODE_ENV = production

2. DATABASE_URL = file:./data/prod.db

3. OLLAMA_BASE_URL = http://localhost:11434

4. NEXTAUTH_SECRET = 
   [Générez avec: openssl rand -base64 32]
   [Ou utilisez: 6b8f5e9d3a2c1b4f7e8d9a0b1c2d3e4f5g6h7i8j9k0l1m2n3o4p5q6r7s8t9u0v1w2]

5. NEXTAUTH_URL = 
   [Laissez vide pour l'instant, on mettra l'URL après]
```

### 4. Ajouter Disk Persistant (1 min)
```
Section "Disks":
→ Click "Add Disk"
→ Configurez:
   Name:        data
   Mount Path:  /opt/render/project/src/data
   Size:        1 GB
→ Click "Save"
```

### 5. Premier Déploiement (2 min)
```
→ Le build démarre automatiquement
→ Attendez "Your service is live"
→ Notez l'URL: https://ecotracker-xxx.onrender.com
```

### 6. Mettre à jour NEXTAUTH_URL (30 sec)
```
→ Retournez dans Environment Variables
→ Mettez à jour NEXTAUTH_URL avec votre URL exacte
→ Click "Save Changes"
→ Le service redémarre (1 min)
```

### 7. Installer Ollama (OBLIGATOIRE) (3 min)
```
Dans Render Dashboard:
→ Click sur "Shell" (icône terminal)
→ Tapez ces commandes:

curl -fsSL https://ollama.com/install.sh | sh
ollama serve &
sleep 10
ollama pull llava
ollama list

→ Vous devriez voir: llava:latest
```

### 8. Vérification Finale (1 min)
```
→ Ouvrez votre URL: https://ecotracker-xxx.onrender.com
→ Vous devriez voir la page d'accueil EcoTracker
→ Testez: créez un compte, uploadez une image
```

---

## ⚠️ ATTENTION

**Problème connu:** Après 15 minutes sans visite, le serveur "s'endort"
- Premier chargement = lent (30 secondes de réveil)
- Solutions: Utilisez UptimeRobot (ping gratuit toutes les 14 min)

---

## 🆓 OPTIONNEL: Garder Éveillé (UptimeRobot)

```
→ https://uptimerobot.com
→ Sign Up Free
→ "Add New Monitor"
   Type: HTTP(s)
   URL: https://votre-url.onrender.com
   Monitoring Interval: 14 minutes (max gratuit)
→ Save
```

---

## 📊 RÉCAPITULATIF FICHERS PRÊTS

```
eco-tracker/app/
├── render.yaml              ✅ Config Render
├── setup-ollama.sh          ✅ Script install
├── DEPLOY.md               ✅ Guide détaillé
├── DEPLOY_SUMMARY.md        ✅ Résumé rapide
├── DEPLOY_CHECKLIST.md     ✅ Ce fichier
└── src/
    └── ... (tout le code)
```

---

## 🎯 URL FINALE ATTENDUE

```
https://ecotracker-xxx.onrender.com
```

Remplacez `xxx` par votre identifiant unique Render.

---

## 💬 SUPPORT

Si bloqué sur une étape, envoyez-moi:
- Numéro de l'étape
- Message d'erreur exact
- Screenshot si possible

---

**DÉMARRAGE:** Quand vous êtes prêt à commencer étape 1.

**Généré:** 2026-05-08 09:36:30 CET

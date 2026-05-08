# Déploiement - EcoTracker (Option A: Render)

**Date:** 2026-05-08 09:36  
**Option choisie:** Render (VPS gratuit)  
**Coût:** 0€  
**Statut:** ✅ Configuration prête

---

## 🎯 Ce qui est configuré

### Fichiers Déploiement Créés

| Fichier | Description |
|---------|-------------|
| `render.yaml` | Configuration automatique Render |
| `setup-ollama.sh` | Script installation Ollama |
| `package.json` | Dépendances optimisées |
| `DEPLOY.md` | Guide déploiement complet |

### Stack Finale (Gratuit)

| Composant | Technologie | Coût |
|-----------|-------------|------|
| Frontend + API | Next.js sur Render | 0€ |
| Database | SQLite (fichier) | 0€ |
| Auth | NextAuth.js | 0€ |
| IA/LLM | Ollama local | 0€ |
| **TOTAL** | | **0€** |

---

## 🚀 Pour Déployer (10 minutes)

### Étape 1: Compte Render (2 min)
```
→ https://render.com
→ "Sign up with GitHub"
→ Autorisez l'accès
```

### Étape 2: Nouveau Service (3 min)
```
Dashboard → "New +" → "Web Service"
→ Connectez votre repo Git (eco-tracker)
→ Configurez:
   Name: ecotracker
   Runtime: Node
   Build Command: npm install && npx prisma migrate deploy && npm run build
   Start Command: npm start
   Plan: Free
```

### Étape 3: Variables (2 min)
```
Environment Variables:
- NODE_ENV = production
- DATABASE_URL = file:./data/prod.db
- OLLAMA_BASE_URL = http://localhost:11434
- NEXTAUTH_SECRET = (générer avec openssl rand -base64 32)
- NEXTAUTH_URL = https://votre-url.render.com
```

### Étape 4: Disk (1 min)
```
Add Disk:
- Name: data
- Mount Path: /opt/render/project/src/data
- Size: 1 GB (max gratuit)
```

### Étape 5: Déployer (2 min)
```
→ Click "Create Web Service"
→ Attendez le build (5-10 min)
→ Ouvrez l'URL
```

---

## ⚠️ Limitations Gratuites

| Aspect | Limite | Solution |
|--------|--------|----------|
| Spin down | Après 15 min d'inactivité | UptimeRobot (ping gratuit) |
| Disk | 1 GB max | Suffisant pour démarrer |
| RAM | 512 MB | OK pour Ollama + app |

---

## 🔧 Post-Déploiement Obligatoire

Dans le terminal Render (après premier déploiement):

```bash
# Installer Ollama
curl -fsSL https://ollama.com/install.sh | sh

# Démarrer Ollama (en arrière-plan)
ollama serve &

# Attendre 10 secondes
sleep 10

# Télécharger le modèle (4.5 GB, une fois)
ollama pull llava

# Vérifier
ollama list
```

---

## ✅ Vérification Finale

1. [ ] URL accessible: https://votre-app.render.com
2. [ ] Page d'accueil charge
3. [ ] Inscription fonctionne
4. [ ] Upload facture fonctionne
5. [ ] Dashboard affiche données

---

## 🆓 Garder Éveillé (Optionnel)

Pour éviter le "spin down" (15 min):

1. Allez sur https://uptimerobot.com
2. Créez compte gratuit
3. "Add Monitor"
   - Type: HTTP(s)
   - URL: https://votre-app.render.com
   - Interval: 14 minutes (max gratuit)
4. Ajoutez votre email pour alertes

---

## 📁 Récapitulatif Fichiers

```
eco-tracker/
├── app/
│   ├── render.yaml              ✅ Configuration Render
│   ├── setup-ollama.sh          ✅ Script Ollama
│   ├── DEPLOY.md               ✅ Guide complet
│   ├── package.json            ✅ Optimisé
│   └── ... (tous les fichiers app)
├── INSTALLATION.md              📖 Guide local
├── DEPLOY_SUMMARY.md           📖 Ce fichier
└── DASHBOARD.md                📖 Suivi temps réel
```

---

## 🎉 Prochaines Étapes

### Toi (maintenant)
1. [ ] Créer compte Render
2. [ ] Connecter repo GitHub
3. [ ] Configurer service
4. [ ] Installer Ollama (terminal)
5. [ ] Tester l'app en ligne

### Optionnel
- [ ] Configurer UptimeRobot
- [ ] Partager l'URL
- [ ] Commencer à utiliser

---

## 💰 Coût Réel

| Service | Coût |
|---------|------|
| Render Web Service | 0€ |
| Render Disk 1GB | 0€ |
| Ollama (local) | 0€ |
| UptimeRobot | 0€ |
| **TOTAL** | **0€** |

---

**Généré:** 2026-05-08 09:36:00 CET  
**Statut:** ✅ Prêt pour déploiement

**BESOIN D'AIDE ?** → Voir `DEPLOY.md` ou me demander

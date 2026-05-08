# Déploiement Render.com - EcoTracker (GRATUIT)

**Coût:** 0€  
**URL finale:** https://ecotracker.onrender.com  
**Temps setup:** 10 minutes

---

## 🚀 Déploiement Automatique (2 étapes)

### Étape 1: Créer compte Render
1. Allez sur https://render.com
2. Connectez avec GitHub
3. Créez un nouveau "Web Service"

### Étape 2: Configurer
| Paramètre | Valeur |
|-----------|--------|
| **Name** | ecotracker |
| **Runtime** | Node |
| **Build Command** | `npm install && npx prisma migrate deploy && npm run build` |
| **Start Command** | `npm start` |
| **Plan** | Free |

**Variables d'environnement:**
- `NODE_ENV` = `production`
- `DATABASE_URL` = `file:./data/prod.db`
- `OLLAMA_BASE_URL` = `http://localhost:11434`
- `NEXTAUTH_SECRET` = (générer avec `openssl rand -base64 32`)
- `NEXTAUTH_URL` = (votre URL Render, ex: `https://ecotracker.onrender.com`)

**Disk:**
- Name: `data`
- Mount Path: `/opt/render/project/src/data`
- Size: 1 GB

---

## ⚠️ Limitations Gratuites

| Aspect | Limite | Impact |
|--------|--------|--------|
| **Spin down** | Après 15 min inactivité | Premier chargement lent (30s) |
| **Disk** | 1 GB max | Suffisant pour démarrer |
| **RAM** | 512 MB | Ollama + app OK |

---

## 🔧 Post-Déploiement

### Installer Ollama sur Render (manuel)
Dans le terminal Render:
```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama serve &
ollama pull llava
```

### Ou utiliser le script
```bash
chmod +x setup-ollama.sh
./setup-ollama.sh
```

---

## ✅ Vérification

1. **Testez l'app:** https://ecotracker.onrender.com
2. **Créez un compte**
3. **Uploadez une facture**
4. **Vérifiez le dashboard**

---

## 🆓 Alternative Si Render Lent

**Solution:** Utilisez un ping service (prendre le serveur "éveillé"):
- https://uptimerobot.com (gratuit)
- Ping toutes les 14 minutes
- Empêche le "spin down"

---

**Coût total mensuel: 0€**

**Généré:** 2026-05-08

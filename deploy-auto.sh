#!/bin/bash
# Script de déploiement automatique EcoTracker
# Usage: ./deploy-auto.sh

set -e

echo "==================================="
echo "EcoTracker - Déploiement Automatique"
echo "==================================="
echo ""

# Couleurs
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Vérifications
echo "[1/8] Vérification des prérequis..."

if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git n'est pas installé${NC}"
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js n'est pas installé${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Prérequis OK${NC}"

# Étape 2: GitHub
echo ""
echo "[2/8] Configuration GitHub..."

if [ ! -d .git ]; then
    git init
    git add .
    git commit -m "Initial commit - EcoTracker"
    echo -e "${GREEN}✅ Repo Git initialisé${NC}"
else
    echo -e "${YELLOW}⚠️  Repo Git existe déjà${NC}"
fi

# Demander username GitHub
read -p "Ton nom d'utilisateur GitHub: " GITHUB_USER
read -p "Ton email GitHub: " GITHUB_EMAIL

git config user.name "$GITHUB_USER"
git config user.email "$GITHUB_EMAIL"

# Créer repo GitHub via API (nécessite token)
echo ""
echo "[3/8] Création repo GitHub..."
echo -e "${YELLOW}⚠️  Tu dois créer manuellement le repo sur https://github.com/new${NC}"
echo "Nom du repo: ecotracker"
echo "Puis appuie sur ENTREE pour continuer..."
read

read -p "URL du repo GitHub (ex: https://github.com/$GITHUB_USER/ecotracker.git): " REPO_URL

git remote add origin $REPO_URL 2>/dev/null || git remote set-url origin $REPO_URL
git branch -M main
git push -u origin main

echo -e "${GREEN}✅ Code poussé sur GitHub${NC}"

# Étape 4: Vérifier render.yaml
echo ""
echo "[4/8] Vérification configuration Render..."

if [ ! -f "render.yaml" ]; then
    echo -e "${RED}❌ render.yaml manquant${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Configuration Render prête${NC}"

# Étape 5: Générer clé secrète
echo ""
echo "[5/8] Génération clés..."

if command -v openssl &> /dev/null; then
    NEXTAUTH_SECRET=$(openssl rand -base64 32)
    echo "NEXTAUTH_SECRET=$NEXTAUTH_SECRET" > .env.production
    echo -e "${GREEN}✅ Clé NEXTAUTH_SECRET générée${NC}"
else
    echo -e "${YELLOW}⚠️  OpenSSL non disponible${NC}"
    echo "Génère une clé sur https://generate-secret.vercel.app/32"
fi

# Étape 6: Instructions finales
echo ""
echo "==================================="
echo -e "${GREEN}✅ AUTOMATISATION COMPLÉTÉE${NC}"
echo "==================================="
echo ""
echo "Ce qui est fait:"
echo "  ✅ Code poussé sur GitHub"
echo "  ✅ Configuration Render prête"
echo "  ✅ Variables d'environnement préparées"
echo ""
echo "CE QUE TU DOIS FAIRE MANUELLEMENT:"
echo ""
echo "1. Aller sur https://dashboard.render.com"
echo "2. Connecter avec GitHub"
echo "3. Click 'New +' → 'Web Service'"
echo "4. Sélectionner repo 'ecotracker'"
echo "5. Remplir:"
echo "     Name: ecotracker"
echo "     Root Directory: app"
echo "     Runtime: Node"
echo "     Build Command: npm install && npx prisma migrate deploy && npm run build"
echo "     Start Command: npm start"
echo "     Plan: Free"
echo ""
echo "6. Dans 'Environment':"
echo "     NODE_ENV=production"
echo "     DATABASE_URL=file:./data/prod.db"
echo "     OLLAMA_BASE_URL=http://localhost:11434"
echo "     NEXTAUTH_SECRET=$NEXTAUTH_SECRET"
echo "     NEXTAUTH_URL=[mettre URL après création]"
echo ""
echo "7. Dans 'Disks':"
echo "     Name: data"
echo "     Mount Path: /opt/render/project/src/data"
echo "     Size: 1 GB"
echo ""
echo "8. Attendre le build (~10 min)"
echo ""
echo "9. Dans 'Shell' (terminal Render):"
echo "     curl -fsSL https://ollama.com/install.sh | sh"
echo "     ollama serve &"
echo "     sleep 10"
echo "     ollama pull llava"
echo ""
echo "10. Tester l'URL !"
echo ""
echo "==================================="

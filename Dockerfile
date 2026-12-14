
# Utiliser une image contenant Node.js
FROM node:20-alpine

# Définir le dossier de travail
WORKDIR /app

# Copier le fichier package.json
COPY package.json .

# Installer les dépendances
RUN npm install

# Copier le reste du projet
COPY . .

# Indiquer le port utilisé
EXPOSE 3000

# Démarrer le serveur
CMD ["npm", "start"]

FROM node:20-alpine

WORKDIR /app

# Copier les fichiers de dépendances
COPY backend/package*.json ./

# Installer les dépendances
RUN npm install --omit=dev

# Copier le code backend
COPY backend/ .

EXPOSE 3000

CMD ["npm", "start"]
# Build stage
FROM node:18-alpine AS build

WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./
COPY package-lock.json* ./

# Installer les dépendances
RUN npm ci --legacy-peer-deps

# Copier le code source
COPY . .

# Build avec configuration docker (JIT activé)
RUN npm run build -- --configuration=docker

# Runtime stage
FROM nginx:alpine

# Supprimer la configuration par défaut
RUN rm -rf /etc/nginx/conf.d/default.conf
RUN rm -rf /usr/share/nginx/html/*

# Copier la configuration Nginx personnalisée
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copier les fichiers buildés
COPY --from=build /app/dist/family-tracker /usr/share/nginx/html

# Vérifier les fichiers copiés (debug)
RUN ls -la /usr/share/nginx/html/

# Exposer le port
EXPOSE 80

# Démarrer Nginx
CMD ["nginx", "-g", "daemon off;"]
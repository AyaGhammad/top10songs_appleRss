FROM nginx:alpine

# Copier les fichiers du frontend
COPY frontend/public/ /usr/share/nginx/html/

# Copier la configuration Nginx
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
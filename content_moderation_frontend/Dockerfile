FROM node:20-alpine AS build

WORKDIR /app

# Ensure we use an environment variable for the API URL during build or runtime
# For Vite, we prefix with VITE_
ENV VITE_API_URL=http://localhost:8000/api/v1

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
# Update nginx config to handle React Router SPA routing
RUN echo "server { listen 80; location / { root /usr/share/nginx/html; index index.html index.htm; try_files \$uri \$uri/ /index.html; } }" > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

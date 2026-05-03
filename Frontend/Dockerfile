# Build stage
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
COPY package-lock.json* ./

RUN npm ci --legacy-peer-deps

COPY . .

RUN npm run build -- --configuration=docker

FROM nginx:alpine

RUN rm -rf /etc/nginx/conf.d/default.conf
RUN rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist/family-tracker /usr/share/nginx/html

RUN ls -la /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
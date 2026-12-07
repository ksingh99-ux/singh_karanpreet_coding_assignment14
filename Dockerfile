@'
# Build the React app
FROM node:22-bookworm-slim AS build
WORKDIR /singh_karanpreet_final_site
COPY package.json package-lock.json .npmrc ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build

# Serve the build with Nginx on port 5575
FROM nginx:alpine
WORKDIR /singh_karanpreet_final_site
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /singh_karanpreet_final_site/build .
EXPOSE 5575
CMD ["nginx", "-g", "daemon off;"]
'@ | Set-Content Dockerfile
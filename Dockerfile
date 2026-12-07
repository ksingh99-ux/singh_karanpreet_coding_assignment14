# ---------- Stage 1: build the production version of the React app ----------
FROM node:22-bookworm-slim AS build

WORKDIR /singh_karanpreet_final_site

# Install dependencies first (cached unless package files change)
COPY package.json package-lock.json .npmrc ./
RUN npm ci --ignore-scripts

# Copy the source code and create the optimized production build
COPY . .
RUN npm run build

# ---------- Stage 2: serve the build with Nginx ----------
FROM nginx:alpine

# Site files are hosted in this working directory
WORKDIR /singh_karanpreet_final_site

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /singh_karanpreet_final_site/build .

EXPOSE 5575

CMD ["nginx", "-g", "daemon off;"]

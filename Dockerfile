FROM node:18-alpine AS base

RUN apk add --no-cache libc6-compat python3 make g++ vips-dev
RUN npm install -g gatsby-cli

WORKDIR /app

FROM base AS development

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 8000

CMD ["gatsby", "develop", "--host", "0.0.0.0", "--port", "8000"]

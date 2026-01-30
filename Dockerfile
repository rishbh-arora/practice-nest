FROM node:22-alpine AS deps

WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

FROM deps AS build

COPY . .
RUN yarn build

FROM node:22-alpine AS production

WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production && yarn cache clean
COPY --from=build /app/dist ./dist

EXPOSE 3000
CMD ["node", "dist/main"]

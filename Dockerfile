FROM node:18 AS BUILD_IMAGE

WORKDIR /app

COPY ./ .

ARG NODE_ENV

# install dependencies
RUN npm install
RUN npm run build:$NODE_ENV

FROM nginx:stable-alpine

COPY --from=BUILD_IMAGE /app/build /usr/share/nginx/html

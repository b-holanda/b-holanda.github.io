FROM node:22.19-bookworm

RUN apt update -y
RUN npm install -g @angular/cli

WORKDIR /app

USER node

ENTRYPOINT [ "npm", "start" ]

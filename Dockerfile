FROM node:22-alpine

WORKDIR /app

RUN chown node:node /app
USER node

COPY --chown=node:node app/package.json app/package-lock.json* ./
RUN npm install

COPY --chown=node:node app/ .

EXPOSE 5173

ENTRYPOINT ["npm"]
CMD ["run", "dev"]

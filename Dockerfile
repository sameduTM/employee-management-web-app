FROM node:latest

WORKDIR /app

ADD package*.json ./

RUN npm install

ADD app.js ./

EXPOSE 5050

CMD ["npm", "start"]

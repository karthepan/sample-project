FROM node:18-alpine

WORKDIR /app

RUN npm init -y && npm install express cors

COPY script.js ./

EXPOSE 3000

CMD ["node", "script.js"]

FROM node:23-alpine
# RUN apt-get update -y && apt-get install -y openssl
WORKDIR /app
COPY . .
RUN npm install
# RUN npx prisma generate
# RUN npx prisma migrate deploy
RUN npm run build
COPY entrypoint.sh .
ENTRYPOINT ["./entrypoint.sh"]
# CMD ["npm", "start"]

# CMD ["node", "dist//index.js"]

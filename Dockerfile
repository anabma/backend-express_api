FROM node:23-alpine
# RUN apt-get update -y && apt-get install -y openssl
WORKDIR /app
COPY . .
RUN npm install
RUN npx prisma generate
RUN npm run build

CMD ["npm", "start"]

# CMD ["node", "dist//index.js"]

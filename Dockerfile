FROM node:18-slim
WORKDIR /app
COPY . .
RUN npm install
RUN npx prisma generate
RUN npm run build

CMD ["node", "dist//index.js"]

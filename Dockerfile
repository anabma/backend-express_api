FROM node:18-slim
WORKDIR /app
COPY . .
RUN npm install
RUN npx prisma format
RUN npx prisma generate
RUN npm run build

CMD ["npm", "start"]

# CMD ["node", "dist//index.js"]

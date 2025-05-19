FROM node:23-alpine

WORKDIR /app
COPY . .
RUN npm install
RUN npx prisma generate
RUN npm run build
COPY entrypoint.sh .
ENTRYPOINT ["./entrypoint.sh"]


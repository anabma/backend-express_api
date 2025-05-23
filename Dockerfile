FROM node:23-alpine

WORKDIR /app
COPY . .
RUN npm install
RUN npx prisma generate
RUN npm run build
COPY --from=builder /app/dist /app/dist
# COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/prisma /app/prisma
# COPY --from=builder /app/package.json /app/package.json
COPY entrypoint.sh .
RUN chmod +x entrypoint.sh
EXPOSE 3000
ENV PORT=3000
ENTRYPOINT ["./entrypoint.sh"]


# Use Node base image
FROM node:20

WORKDIR /app

# Backend dependencies
COPY package*.json ./
RUN npm install

# Backend code
COPY server.js ./

# Copy pre-built frontend from project root
COPY frontend/build ./frontend/build

EXPOSE 5000

CMD ["node", "server.js"]

# 1. Gunakan image Node.js resmi
FROM node:18-alpine

# 2. Atur direktori kerja
WORKDIR /app

# 3. Salin file dependency
COPY package.json package-lock.json* ./

# 4. Install dependencies
RUN npm install

# 5. Salin semua source code
COPY . .

# 6. Build project Next.js
RUN npm run build

# 7. Jalankan server Next.js
EXPOSE 3000
CMD ["npm", "start"]

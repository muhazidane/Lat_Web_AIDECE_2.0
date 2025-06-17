# Build image

docker build -t nextjs-aidece .

# Jalankan container

docker run -d -p 3000:3000 nextjs-aidece

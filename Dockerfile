# docker build -t --no-cache -t <image_name> -p <hostport>:<container_port>


FROM node:22-alpine
WORKDIR /app

COPY package*.json ./
# RUN excutes while building the image

RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

# CMD executes while the starting of the container
CMD ["npx" , "serve" , "-s" , "dist"]

#check log file sudo docker logs <container id>
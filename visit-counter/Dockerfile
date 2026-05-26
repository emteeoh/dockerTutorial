# TODO: Choose a base image.
# Use the official Node.js image. Pin to a specific version, not "latest".
# Use the -alpine variant to keep the image small.
FROM TODO

WORKDIR /app

# TODO: Copy package files and install dependencies before copying source code.
# This ordering matters — it lets Docker cache the npm install layer.
COPY package*.json ./
RUN TODO

COPY . .

EXPOSE 3000

# TODO: Add the command to start the application.
CMD TODO

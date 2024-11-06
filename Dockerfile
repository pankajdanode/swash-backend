# Use the official Node.js image
FROM node:18-alpine
# Set the working directory inside the container
WORKDIR /app

# Install NestJS CLI globally
RUN npm install -g @nestjs/cli
# Copy package.json and package-lock.json
COPY package*.json ./
# Install dependencies
RUN npm install
# Copy the rest of the source code
COPY . .
# Install development dependencies (e.g., nodemon)
RUN npm install --save-dev nodemon
#RUN npm install -g @nestjs/cli

# Expose the port 3001 your app runs on and port 9229 debug mode
EXPOSE 3001

# Start the app with nodemon
CMD ["npm", "run", "start:dev"]
#CMD ["npm", "run", "start:debug"]

# Uncomment when to Build the NestJS app - Used when need to build for dev, staging or production enviornmet
#RUN npm run build
#CMD ["npm", "run", "start:prod"]
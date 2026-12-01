FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./
RUN npm install --production --silent

# Bundle app source
COPY . .

ENV PORT=3000
EXPOSE 3000

CMD ["npm", "start"]

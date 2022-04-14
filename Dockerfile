FROM node:16.14-alpine

# Create the bot's directory
RUN mkdir -p /usr/src/bot
WORKDIR /usr/src/bot

# Create database dir
RUN mkdir /usr/src/bot/database

COPY package*.json /usr/src/bot/
RUN npm ci

COPY . /usr/src/bot

# Start the bot.
CMD ["npm", "start"]

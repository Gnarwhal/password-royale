#!/usr/bin/bash

# install packages
pnpm i

# create .env file
cat << 'EOS' > .env
PORT=8080
DISCORD_CLIENT_ID=
DISCORD_CLIENT_SECRET=
DISCORD_API_URL=https://discord.com/api/v10
DISCORD_CDN_URL=https://cdn.discordapp.com
COOKIE_NAME=PW_AUTH
EOS
echo COOKIE_SECRET=$(openssl rand -base64 36) >> .env
cat << 'EOS' >> .env
NODE_ENV=development
EOS

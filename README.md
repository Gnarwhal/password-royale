# Password Royale

<img src="src/public/logo.svg" width="128"/>

# Setup

## Prerequisites

- Be on linux or WSL.
- Have `node >=26.13.0` and `pnpm >=12.23.0` installed.

## Steps

- Run [`./setup.sh`](./setup.sh). This installs packages and creates `.env` in the project directory.
- Create or use an existing Discord application using [Discord Developer Portal](https://discord.com/developers/applications).
- Enable OAuth2 for your Discord application.
- Copy the application's Client ID into `.env` for the value of `DISCORD_CLIENT_ID=`.
- Copy the application's Client Secret into `.env` for the value of `DISCORD_CLIENT_SECRET=`.

A completed `.env` file should look something like this:

```dotenv
PORT=8080
DISCORD_CLIENT_ID=1072856242716241984
DISCORD_CLIENT_SECRET=IxSycR6dowRyVWMhlaiKiGocaT72AXQ3
DISCORD_API_URL=https://discord.com/api/v10
DISCORD_CDN_URL=https://cdn.discordapp.com
COOKIE_NAME=PW_AUTH
COOKIE_SECRET=bQX2VXopY11IftFGrBJF+N1i0a4124HYeInSReyfWNzfm35p
NODE_ENV=development
```

<small>These are not real values</small>

- Run `pnpm start:dev`.
- Open `http://localhost:8080` in your browser.

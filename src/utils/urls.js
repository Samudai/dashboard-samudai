require('dotenv').config();

export const discordOAuth = (host) => `https://discord.com/api/oauth2/authorize?client_id=${process.env.DISCORD_CLIENT_ID}&redirect_uri=${host}&response_type=token&scope=identify%20email`

export const discordBot = (host) => `https://discord.com/api/oauth2/authorize?client_id=${process.env.DISCORD_CLIENT_ID}&permissions=8&redirect_uri=${host}&response_type=code&scope=identify%20bot%20applications.commands%20email`

export const gitHubContributor = (host) => `
https://api.notion.com/v1/oauth/authorize?owner=user&client_id=${process.env.GITHUB_OAUTH_CLIENT_ID}&redirect_uri=${host}%2Fnotion&state=test&response_type=code`

export const gitHubAdmin = () => `https://github.com/apps/${process.env.GITHUB_APP_APP_NAME}/installations/new?state=test`

export const notionAuth = (host) => `https://api.notion.com/v1/oauth/authorize?owner=user&client_id=${process.env.NOTION_CLIENT_ID}&redirect_uri=${host}%2Fnotion&state=test&response_type=code`

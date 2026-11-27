import { checkVariables, variable } from './variables-helper.js';

process.loadEnvFile(process.env.ENV_FILE ?? '.env');

export const PORT = variable('PORT', { required: true, type: 'number' });
export const SSL_PORT = variable('SSL_PORT', { type: 'number' });
export const DISCORD_CLIENT_ID = variable('DISCORD_CLIENT_ID', {
	required: true,
	secret: true,
});
export const DISCORD_CLIENT_SECRET = variable('DISCORD_CLIENT_SECRET', {
	required: true,
	secret: true,
});
export const DISCORD_API_URL = variable('DISCORD_API_URL', {
	required: true,
});
export const DISCORD_CDN_URL = variable('DISCORD_CDN_URL', {
	required: true,
});
export const COOKIE_NAME = variable('COOKIE_NAME', {
	required: true,
});
export const COOKIE_SECRET = variable('COOKIE_SECRET', {
	required: true,
	secret: true,
});
export const NODE_ENV = variable('NODE_ENV');
export const HTTPS_CERT_FILE_PATH = variable('HTTPS_CERT_FILE_PATH');
export const HTTPS_KEY_FILE_PATH = variable('HTTPS_KEY_FILE_PATH');
export const INSECURE_MODE = variable('INSECURE_MODE', { type: 'boolean' });
export const APP_ORIGIN = variable('APP_ORIGIN');

checkVariables();

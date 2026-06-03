import axios from 'axios';

/**
 * Retrieves environment variables safely in both Browser (Vite) and Node contexts.
 * 
 * @param {string} name - Variable name
 * @param {string} defaultValue - Fallback value
 * @returns {string} resolved environment variable value
 */
function getEnv(name, defaultValue = '') {
  // 1. Browser/Vite environment
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[name]) {
      return import.meta.env[name];
    }
  } catch (e) {
    // Ignore ReferenceError for import.meta in environments that don't support it
  }

  // 2. Node.js environment
  try {
    if (typeof process !== 'undefined' && process.env && process.env[name]) {
      return process.env[name];
    }
  } catch (e) {
    // Ignore ReferenceError
  }

  return defaultValue;
}

/**
 * Sends a log entry to the evaluation service API.
 * 
 * @param {object} logPayload - Cleaned log entry containing stack, level, packageName, and message.
 */
export async function sendLogToApi(logPayload) {
  const rawApiUrl = getEnv('VITE_LOG_API_URL') || getEnv('LOG_API_URL') || 'http://4.224.186.213/evaluation-service';
  const apiToken = getEnv('VITE_LOG_API_TOKEN') || getEnv('LOG_API_TOKEN');

  const baseUrl = rawApiUrl.replace(/\/$/, '');
  const targetUrl = `${baseUrl}/logs`;

  const headers = {
    'Content-Type': 'application/json',
  };

  if (apiToken) {
    headers['Authorization'] = `Bearer ${apiToken}`;
  }

  // Map and normalize component name to allowed API package labels
  const pkgName = (logPayload.packageName || '').toLowerCase().trim();
  let resolvedPkg = 'middleware';
  if (pkgName.includes('api') || pkgName.includes('network') || pkgName.includes('auth')) {
    resolvedPkg = 'api';
  } else if (pkgName.includes('util') || pkgName.includes('calculator') || pkgName.includes('date') || pkgName.includes('format')) {
    resolvedPkg = 'utils';
  }

  // Ensure log message satisfies the 5-48 character length constraints
  let messageText = (logPayload.message || '').trim();
  if (messageText.length < 5) {
    messageText = `${messageText} (valid length)`;
  }
  if (messageText.length > 48) {
    messageText = messageText.substring(0, 48);
  }

  const cleanPayload = {
    stack: logPayload.stack,
    level: logPayload.level,
    package: resolvedPkg,
    message: messageText
  };

  try {
    const response = await axios.post(targetUrl, cleanPayload, { headers });
    return response.data;
  } catch (error) {
    console.error('Failed to transmit log payload to logging service:', error.message);
    throw error;
  }
}

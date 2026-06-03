import { validateLogInputs } from './validators.js';
import { sendLogToApi } from './api.js';

/**
 * Reusable Log function. Validates input parameters and transmits
 * logs to the configured HTTP remote logging service.
 * 
 * @param {string} stack - Lowercase execution environment ('frontend' | 'backend')
 * @param {string} level - Lowercase severity level ('debug' | 'info' | 'warn' | 'error' | 'fatal')
 * @param {string} packageName - Module name or feature tag
 * @param {string} message - Human-readable message explaining the log event
 * @returns {Promise<any>} The response payload from the logging service
 */
export async function Log(stack, level, packageName, message) {
  try {
    // 1. Validate inputs before transmitting
    const validatedPayload = validateLogInputs(stack, level, packageName, message);
    
    // 2. Dispatch to service API
    const response = await sendLogToApi(validatedPayload);
    
    // 3. Print to local console for developer debugging convenience
    const consoleMethod = ['error', 'fatal'].includes(validatedPayload.level)
      ? 'error'
      : validatedPayload.level === 'warn'
        ? 'warn'
        : 'log';
    
    console[consoleMethod](
      `[${validatedPayload.stack.toUpperCase()}] [${validatedPayload.level.toUpperCase()}] [${validatedPayload.packageName}] ${validatedPayload.message}`
    );
    
    return response;
  } catch (error) {
    // Log to console locally to avoid swallow errors, but propagate
    console.error(`Logger error occurred while processing log [Level: ${level}, Msg: ${message}]:`, error.message);
    throw error;
  }
}

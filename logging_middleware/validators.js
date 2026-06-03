import { SUPPORTED_STACKS, SUPPORTED_LEVELS } from './constants.js';

/**
 * Validates inputs for the Log function.
 * Throws an Error if validation fails.
 * 
 * @param {string} stack - 'frontend' or 'backend'
 * @param {string} level - 'debug', 'info', 'warn', 'error', 'fatal'
 * @param {string} packageName - Name of module/component initiating the log
 * @param {string} message - Logging details
 */
export function validateLogInputs(stack, level, packageName, message) {
  if (typeof stack !== 'string') {
    throw new Error(`Validation Error: 'stack' must be a string. Received: ${typeof stack}`);
  }
  const cleanStack = stack.trim().toLowerCase();
  if (!SUPPORTED_STACKS.includes(cleanStack)) {
    throw new Error(`Validation Error: 'stack' must be one of [${SUPPORTED_STACKS.join(', ')}]. Received: '${stack}'`);
  }

  if (typeof level !== 'string') {
    throw new Error(`Validation Error: 'level' must be a string. Received: ${typeof level}`);
  }
  const cleanLevel = level.trim().toLowerCase();
  if (!SUPPORTED_LEVELS.includes(cleanLevel)) {
    throw new Error(`Validation Error: 'level' must be one of [${SUPPORTED_LEVELS.join(', ')}]. Received: '${level}'`);
  }

  if (typeof packageName !== 'string' || packageName.trim() === '') {
    throw new Error("Validation Error: 'packageName' must be a non-empty string.");
  }

  if (typeof message !== 'string' || message.trim() === '') {
    throw new Error("Validation Error: 'message' must be a non-empty string.");
  }

  return {
    stack: cleanStack,
    level: cleanLevel,
    packageName: packageName.trim(),
    message: message.trim()
  };
}

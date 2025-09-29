/**
 * Generate a unique message ID
 * @returns Unique string ID
 */
export const generateMessageId = (): string => {
  return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Validate message text
 * @param text - The message text to validate
 * @returns Boolean indicating if message is valid
 */
export const isValidMessage = (text: string): boolean => {
  return text.trim().length > 0 && text.trim().length <= 1000
}

/**
 * Sanitize message text by removing extra whitespace
 * @param text - The message text to sanitize
 * @returns Cleaned message text
 */
export const sanitizeMessageText = (text: string): string => {
  return text.trim().replace(/\s+/g, ' ')
}

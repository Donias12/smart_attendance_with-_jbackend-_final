/**
 * Generate a random alphanumeric string
 * @param {number} length - Length of the string to generate
 * @returns {string} - Random alphanumeric string
 */
exports.generateRandomString = (length) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Generate a module invite code  e.g. "INV-AB12CD"
 * @returns {string}
 */
exports.generateInviteCode = () => {
  // NOTE: use exports.* (not this.*) — arrow functions have no 'this' in CommonJS
  return `INV-${exports.generateRandomString(6)}`;
};

/**
 * Generate a session code for attendance  e.g. "X7KP2Q"
 * @returns {string}
 */
exports.generateSessionCode = () => {
  return exports.generateRandomString(6);
};

/**
 * Return a Date that is `minutes` from now
 * @param {number} minutes
 * @returns {Date}
 */
exports.calculateExpiryTime = (minutes) => {
  return new Date(Date.now() + minutes * 60_000);
};

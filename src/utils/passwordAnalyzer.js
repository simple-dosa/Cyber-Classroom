// src/utils/passwordAnalyzer.js

export const SHAME_WALL = [
  "123456", "password", "123456789", "qwerty", "12345678", 
  "111111", "1234567", "colloquial", "iloveyou", "pussycat",
  "admin", "welcome", "letmein", "shadow", "monkey", 
  "football", "dragon", "master", "charlie", "trustnoone"
];

// Helper to check if password is blacklisted
export function isBlacklisted(password) {
  if (!password) return false;
  return SHAME_WALL.includes(password.toLowerCase().trim());
}

export function analyzePassword(password) {
  if (!password) return { score: 0, feedback: "Please enter a password", crackTime: "Instant" };

  let poolSize = 0;
  const checks = {
    hasLower: /[a-z]/.test(password),
    hasUpper: /[A-Z]/.test(password),
    hasDigit: /[0-9]/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
  };

  if (checks.hasLower) poolSize += 26;
  if (checks.hasUpper) poolSize += 26;
  if (checks.hasDigit) poolSize += 10;
  if (checks.hasSpecial) poolSize += 32; // Standard special characters

  const length = password.length;
  
  // Calculate Entropy: E = L * log2(R)
  const entropy = length * Math.log2(poolSize || 1);
  
  // Estimate crack time assuming 1 billion guesses per second
  const guesses = Math.pow(2, entropy);
  const secondsToCrack = guesses / 1e9;

  let crackTimeText = "Instant";
  if (secondsToCrack > 31536000 * 1000) {
    crackTimeText = "Centuries";
  } else if (secondsToCrack > 31536000) {
    crackTimeText = `${Math.round(secondsToCrack / 31536000)} years`;
  } else if (secondsToCrack > 86400) {
    crackTimeText = `${Math.round(secondsToCrack / 86400)} days`;
  } else if (secondsToCrack > 3600) {
    crackTimeText = `${Math.round(secondsToCrack / 3600)} hours`;
  } else if (secondsToCrack > 60) {
    crackTimeText = `${Math.round(secondsToCrack / 60)} minutes`;
  } else if (secondsToCrack > 0) {
    crackTimeText = `${secondsToCrack.toFixed(2)} seconds`;
  }

  // Calculate score from 0 to 4 based on entropy thresholds
  let score = 0;
  if (entropy > 30) score = 1; // Weak
  if (entropy > 50) score = 2; // Moderate
  if (entropy > 65) score = 3; // Strong
  if (entropy > 80) score = 4; // Unbreakable

  // Provide explicit actionable items
  const improvements = [];
  if (length < 12) improvements.push("Make it at least 12 characters long");
  if (!checks.hasUpper) improvements.push("Add uppercase letters (A-Z)");
  if (!checks.hasDigit) improvements.push("Add numbers (0-9)");
  if (!checks.hasSpecial) improvements.push("Add special characters (!@#$)");

  return {
    entropy,
    score, // 0 to 4 scale
    crackTime: crackTimeText,
    improvements,
    isBlacklisted: isBlacklisted(password),
    checks,
  };
}

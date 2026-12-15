module.exports = function validatePassword(pw) {
  const missing = [];
  if (typeof pw !== "string" || pw.length < 6) missing.push("at least 6 characters");
  if (!/[a-z]/.test(pw)) missing.push("a lowercase letter");
  if (!/[A-Z]/.test(pw)) missing.push("a capital letter");
  if (!/\d/.test(pw)) missing.push("a digit");
  if (!/[^A-Za-z0-9]/.test(pw)) missing.push("a special character");
  return missing; // empty array = password is fine
};
import { requiredString, validEmail } from '../utils/validation.js';
import { HttpError } from '../utils/httpError.js';

export function validateRegistration(body = {}) {
  return {
    name: requiredString(body.name, 'Name'),
    email: validEmail(body.email),
    password: validatePassword(body.password)
  };
}

export function validateLogin(body = {}) {
  const password = requiredString(body.password, 'Password', 128);
  if (Buffer.byteLength(password, 'utf8') > 72) {
    throw new HttpError(400, 'Password must be at most 72 bytes.');
  }
  return {
    email: validEmail(body.email),
    password
  };
}

function validatePassword(password) {
  if (typeof password !== 'string' || password.length < 10 || Buffer.byteLength(password, 'utf8') > 72) {
    throw new HttpError(400, 'Password must be at least 10 characters and at most 72 bytes.');
  }
  return password;
}

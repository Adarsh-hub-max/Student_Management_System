import mongoose from 'mongoose';
import { HttpError } from './httpError.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s().-]{7,20}$/;

export function validateObjectId(id) {
  if (!mongoose.isValidObjectId(id)) {
    throw new HttpError(400, 'Invalid record ID.');
  }
}

export function requiredString(value, field, max = 120) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max) {
    throw new HttpError(400, `${field} is required and must be at most ${max} characters.`);
  }
  return value.trim();
}

export function validEmail(value) {
  const email = requiredString(value, 'Email', 254).toLowerCase();
  if (!emailPattern.test(email)) throw new HttpError(400, 'Enter a valid email address.');
  return email;
}

export function validPhone(value) {
  const phone = requiredString(value, 'Phone number', 20);
  if (!phonePattern.test(phone)) throw new HttpError(400, 'Enter a valid phone number.');
  return phone;
}

export function validDate(value, field) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) throw new HttpError(400, `${field} must be a valid date.`);
  return date;
}

export function parsePage(value, fallback, max = Number.MAX_SAFE_INTEGER) {
  const number = Number(value || fallback);
  if (!Number.isInteger(number) || number < 1) throw new HttpError(400, 'Pagination values must be positive integers.');
  return Math.min(number, max);
}

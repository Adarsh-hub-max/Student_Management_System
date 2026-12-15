import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { HttpError } from '../utils/httpError.js';
import { validateLogin, validateRegistration } from '../validators/auth.js';

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 24 * 60 * 60 * 1000,
  path: '/'
});

function setSessionCookie(res, user) {
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
  res.cookie('sms_token', token, cookieOptions());
}

export async function register(req, res) {
  if (!process.env.ADMIN_SETUP_KEY) throw new HttpError(503, 'Admin registration is disabled. Configure ADMIN_SETUP_KEY to enable registration.');
  if (req.get('x-admin-setup-key') !== process.env.ADMIN_SETUP_KEY) {
    throw new HttpError(403, 'A valid administrator registration key is required.');
  }
  await User.createIndexes();
  if (await User.exists({})) {
    throw new HttpError(403, 'Administrator registration is no longer available.');
  }
  const input = validateRegistration(req.body);
  let user;
  try {
    user = await User.create({
      ...input,
      password: await bcrypt.hash(input.password, 12),
      bootstrapAdmin: true
    });
  } catch (error) {
    if (error.code === 11000 && error.keyPattern?.bootstrapAdmin) {
      throw new HttpError(403, 'Administrator registration is no longer available.');
    }
    throw error;
  }
  setSessionCookie(res, user);
  res.status(201).json({ success: true, message: 'Administrator account created.', data: { user: { id: user.id, name: user.name, email: user.email } } });
}

export async function setupStatus(req, res) {
  const adminExists = await User.exists({});
  const registrationAvailable = Boolean(process.env.ADMIN_SETUP_KEY) && !adminExists;
  res.json({ success: true, data: { registrationAvailable } });
}

export async function login(req, res) {
  const input = validateLogin(req.body);
  const user = await User.findOne({ email: input.email }).select('+password');
  if (!user || !(await bcrypt.compare(input.password, user.password))) {
    throw new HttpError(401, 'Email or password is incorrect.');
  }
  setSessionCookie(res, user);
  res.json({ success: true, message: 'Signed in successfully.', data: { user: { id: user.id, name: user.name, email: user.email } } });
}

export function me(req, res) {
  res.json({ success: true, data: { user: { id: req.user.id, name: req.user.name, email: req.user.email } } });
}

export function logout(req, res) {
  res.clearCookie('sms_token', { ...cookieOptions(), maxAge: undefined });
  res.json({ success: true, message: 'Signed out successfully.' });
}

import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { HttpError } from '../utils/httpError.js';

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.sms_token;
    if (!token) throw new HttpError(401, 'Please sign in to continue.');
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.sub).select('name email role');
    if (!user) throw new HttpError(401, 'Your session is no longer valid. Please sign in again.');
    req.user = user;
    next();
  } catch (error) {
    if (error instanceof HttpError) return next(error);
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new HttpError(401, 'Your session is invalid or expired. Please sign in again.'));
    }
    next(error);
  }
}

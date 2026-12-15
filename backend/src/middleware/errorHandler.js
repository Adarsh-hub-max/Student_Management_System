import { HttpError } from '../utils/httpError.js';

export function notFound(req, res, next) {
  next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(error, req, res, next) {
  let status = error.status || 500;
  let message = error.message || 'An unexpected server error occurred.';
  let details = error.details;

  if (error.name === 'ValidationError') {
    status = 400;
    message = 'Please check the submitted information.';
    details = Object.values(error.errors).map((item) => item.message);
  } else if (error.code === 11000) {
    status = 409;
    const field = Object.keys(error.keyPattern || {})[0] || 'record';
    message = `${field} is already in use.`;
  } else if (error.name === 'CastError') {
    status = 400;
    message = 'Invalid record ID.';
  } else if (!error.status) {
    console.error(error);
    message = 'An unexpected server error occurred.';
  }

  res.status(status).json({ success: false, message, ...(details ? { details } : {}) });
}

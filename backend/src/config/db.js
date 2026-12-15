import mongoose from 'mongoose';
import User from '../models/User.js';

export async function connectDatabase(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error('MONGODB_URI is not configured.');
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  
  await User.createCollection();
  const indexes = await User.collection.indexes();
  const obsoleteRoleIndex = indexes.find((index) =>
    index.unique && Object.keys(index.key).length === 1 && Object.hasOwn(index.key, 'role')
  );
  if (obsoleteRoleIndex) {
    await User.collection.dropIndex(obsoleteRoleIndex.name);
    console.info(`Removed obsolete unique administrator index: ${obsoleteRoleIndex.name}`);
  }
  return mongoose.connection;
}

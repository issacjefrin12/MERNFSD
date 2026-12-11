import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from '../model/userSchema.js';

const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(data, { creating = false } = {}) {
  const errors = [];
  const allowed = ['name', 'email', 'password', 'age', 'role'];

  for (const key of Object.keys(data)) {
    if (!allowed.includes(key)) errors.push(`Unknown field: ${key}`);
  }

  if (creating || Object.hasOwn(data, 'name')) {
    if (typeof data.name !== 'string' || !data.name.trim()) errors.push('Name is required and cannot be empty');
  }
  if (creating || Object.hasOwn(data, 'email')) {
    if (typeof data.email !== 'string' || !emailPattern.test(data.email.trim())) errors.push('Please provide a valid email');
  }
  if (creating || Object.hasOwn(data, 'password')) {
    if (typeof data.password !== 'string' || data.password.length < 8) errors.push('Password must be at least 8 characters');
    else {
      if (!/[A-Z]/.test(data.password)) errors.push('Password must contain an uppercase letter');
      if (!/[a-z]/.test(data.password)) errors.push('Password must contain a lowercase letter');
      if (!/[^A-Za-z0-9]/.test(data.password)) errors.push('Password must contain a special character');
    }
  }
  if (creating || Object.hasOwn(data, 'age')) {
    if (typeof data.age !== 'number' || !Number.isFinite(data.age) || data.age < 18) errors.push('Age must be 18 or above');
  }
  if (Object.hasOwn(data, 'role') && !['USER', 'ADMIN'].includes(data.role)) {
    errors.push('Role must be USER or ADMIN');
  }
  return errors;
}

function publicUser(user) {
  const obj = user.toObject ? user.toObject() : user;
  delete obj.password;
  return obj;
}

export async function createUser(data) {
  const errors = validateFields(data, { creating: true });
  if (errors.length) {
    const error = new Error('Validation failed');
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);
  const user = await User.create({
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    password: hashedPassword,
    age: data.age,
    ...(data.role !== undefined ? { role: data.role } : {})
  });
  return publicUser(user);
}

export async function getAllUsers() {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  return users;
}

export async function getUserById(id) {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error('Invalid user id');
    error.statusCode = 400;
    throw error;
  }
  const user = await User.findById(id).select('-password');
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  return user;
}

export async function updateUser(id, data) {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error('Invalid user id');
    error.statusCode = 400;
    throw error;
  }
  if (!data || Object.keys(data).length === 0) {
    const error = new Error('Request body cannot be empty');
    error.statusCode = 400;
    throw error;
  }

  const errors = validateFields(data);
  if (errors.length) {
    const error = new Error('Validation failed');
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const update = { ...data };
  if (update.name !== undefined) update.name = update.name.trim();
  if (update.email !== undefined) update.email = update.email.trim().toLowerCase();
  if (update.password !== undefined) update.password = await bcrypt.hash(update.password, 10);

  const user = await User.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true
  }).select('-password');

  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  return user;
}

export async function deleteUser(id) {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error('Invalid user id');
    error.statusCode = 400;
    throw error;
  }
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  return true;
}

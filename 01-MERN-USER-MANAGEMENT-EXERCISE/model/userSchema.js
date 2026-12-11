import mongoose from 'mongoose';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      validate: {
        validator: value => value.length > 0,
        message: 'Name cannot be empty'
      }
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      unique: true,
      match: [emailRegex, 'Please provide a valid email']
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      select: false
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [18, 'Age must be 18 or above']
    },
    role: {
      type: String,
      enum: {
        values: ['USER', 'ADMIN'],
        message: 'Role must be USER or ADMIN'
      },
      default: 'USER'
    }
  },
  { timestamps: true }
);

userSchema.statics.passwordRegex = passwordRegex;

const User = mongoose.model('User', userSchema);
export default User;

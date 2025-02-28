const mongoose = require('mongoose');
const timestamps = require('mongoose-timestamps');

const Schema = mongoose.Schema;

const StudentSchema = new Schema({
    firstName: { type: String },
    lastName: { type: String },
    standard: { type: String },
    gender: { type: String },
    email: { type: String },
    emailStatus: { type: Number, default: 2, enum: [1, 2] }, // 1 for active, 2 for inactive
    mobileNumber: { type: String },
    password: { type: String },
    otp: { type: String, required: false }, // OTP for authentication
    otpExpiry: { type: Date, required: false }, // OTP expiration time
    status: { type: Number, default: 2, enum: [2, 1] }, // 1 for active, 0 for inactive
    lastLogin: { type: Date, default: null }, // Last login timestamp
    profilePic: { type: String, default: false }, // Profile picture URL (default: false)
    createdAt: Date,
    updatedAt: Date
});

StudentSchema.plugin(timestamps, { index: true });

module.exports = mongoose.model('Student', StudentSchema);

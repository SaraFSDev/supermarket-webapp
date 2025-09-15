const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    name: {
        type: mongoose.Schema.Types.String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String
    },
    role: {
        type: String,
        enum: ['Admin', 'User'],
        default: "User"
    },
},
    { timestamps: true })
//יצוא ע"י שם המודל והסכמה
module.exports = mongoose.model("User", userSchema)
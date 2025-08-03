const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  pseudo: {
    type: String,
    required: true,
    trim: true,
  },
  courriel: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  mot_de_passe: {
    type: String,
    required: true,
  },
  estAdmin: {
    type: Boolean,
    default: false,
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

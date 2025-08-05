const { text } = require('express');
const mongoose = require('mongoose');

const userSchema = new Schema({
    type: String,
    userName : {type: String, required: true},
    password: {type: String, minlength: 8},
    email: {type: String, unique: true},
});

const customer =  mongoose.model('Customer', userSchema);

module.exports = customer;
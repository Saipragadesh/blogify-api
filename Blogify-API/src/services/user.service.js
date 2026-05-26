const User = require('../Models/user.model');

exports.createUser = (data) => User.create(data);

exports.getUserByEmail = (email) => User.findOne({ email });

exports.getUserById = (id) => User.findById(id);

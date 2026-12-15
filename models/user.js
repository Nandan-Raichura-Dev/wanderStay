const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;
const userSchema = new Schema({
  email: { type: String, required: true, unique: true },  
  
});

userSchema.plugin(passportLocalMongoose,{ usernameCaseInsensitive: true });
// username and password will be added by passport-local-mongoose plugin


module.exports = mongoose.model('User', userSchema);

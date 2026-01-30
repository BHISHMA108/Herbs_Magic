const mongoose = require('mongoose');
const profilePicSchema = new mongoose.Schema({
    profileId:{
        type : String,
        required:true,
        unique:true
    },
    userName:{
        type:String,
        required:true
    },
    profilePicData:{
        type:String
    }
});
const profilePic = mongoose.model('profilePic', profilePicSchema);
module.exports = profilePic;
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    profileImage: {
        type: String,
        default: ""
    },
},{ timestamps: true});

// HASH PASSWORD BEFORE SAVING
userSchema.pre("save", async function() {
    // 'this' refers to the document being saved
    if (!this.isModified("password")) return; // no need to hash if password didn't change

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    // DO NOT CALL next() in Mongoose 7+ async hooks
});

// METHOD TO COMPARE PASSWORDS
userSchema.methods.matchPassword = async function(userPassword) {
    return await bcrypt.compare(userPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;

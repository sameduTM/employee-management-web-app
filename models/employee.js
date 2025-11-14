import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true,
    },
    Surname: {
        type: String,
        required: true,
    },
    Department: {
        type: String,
        required: false,
    },
});

const User = mongoose.model('User', UserSchema);

export default User;

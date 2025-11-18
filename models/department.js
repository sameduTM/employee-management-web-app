import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true,
        unique: true,
    },
    Employees: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    ],
});

const Department = mongoose.model('Department', departmentSchema);

export default Department;

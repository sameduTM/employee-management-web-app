import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true,
        unique: true,
    },
    Employees: {
        type: Array,
        required: false,
    },
});

const Department = mongoose.model('Department', departmentSchema);

export default Department;

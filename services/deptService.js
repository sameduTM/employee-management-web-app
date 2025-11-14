import Department from "../models/department.js";
import mongoose from "mongoose";

const ObjectId = mongoose.Types.ObjectId;

class DepartmentService {
    static async createDept(data) {
        // Create a department and save it in db
        try {
            const insertedDept = await Department.insertOne(data);
            return insertedDept;
        } catch (err) {
            return err;
        }
    }
    static async updateDeptByID(id, data) {
        // Update department
        const dept = await Department.findById({ _id: new ObjectId(id) });

        for (const key in data) {
            dept[key] = data[key];
            dept.save();
        }
    }
    static async getAllDepts() {
        // fetch all the departments available
        const allDepts = await Department.find({});

        return allDepts;
    }
    static async getDeptByName(name) {
        // fetch department given its id
        const dept = await Department.findOne({ Name: name });

        return dept;
    }
    static async deleteDeptById(id) {
        try {
            await Department.deleteOne({ _id: new ObjectId(id) });
        } catch (err) {
            console.error(err);
        }
    }
}

export default DepartmentService;

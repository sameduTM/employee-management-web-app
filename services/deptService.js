import Department from "../models/department.js";
import mongoose from "mongoose";

const ObjectId = mongoose.Types.ObjectId;

class DepartmentService {
    static async createDept(data) {
        try {
            const insertedDept = await Department.create(data);
            return await Department.findById(insertedDept._id).populate('Employees');
        } catch (err) {
            return err;
        }
    }
    static async updateDeptByID(id, data) {
        if (!mongoose.isValidObjectId(id)) return null;
        const dept = await Department.findById(id);
        if (!dept) return null;

        const allowed = ['Name'];
        let changed = false;
        for (const key of allowed) {
            if (Object.prototype.hasOwnProperty.call(data, key)) {
                dept[key] = data[key];
                changed = true;
            }
        }
        if (changed) {
            await dept.save();
        }
        return await Department.findById(id).populate('Employees');
    }

    /**
     * Add an employee to a department.
     * @param {string} deptId - Department ID
     * @param {string} userId - User ID to add
     * @returns {Promise<Object>} Updated department or null if not found
     */
    static async addEmployeeToDept(deptId, userId) {
        if (!mongoose.isValidObjectId(deptId) || !mongoose.isValidObjectId(userId)) return null;
        const dept = await Department.findById(deptId);
        if (!dept) return null;
        if (!dept.Employees.includes(userId)) {
            dept.Employees.push(userId);
            await dept.save();
        }
        return await Department.findById(deptId).populate('Employees');
    }
    static async getAllDepts() {
        const allDepts = await Department.find().populate('Employees');
        return allDepts;
    }
    static async getDeptByName(name) {
        const dept = await Department.findOne({ Name: name }).populate('Employees');
        return dept;
    }
    static async deleteDeptById(id) {
        try {
            if (!mongoose.isValidObjectId(id)) return null;
            const res = await Department.deleteOne({ _id: new ObjectId(id) });
            return res;
        } catch (err) {
            console.error(err);
            return null;
        }
    }

    /**
     * Initialize Employees array for departments that don't have it.
     * (Migration helper for existing documents)
     * @returns {Promise<number>} Number of documents updated
     */
    static async migrateEmptyEmployees() {
        try {
            const result = await Department.updateMany(
                { Employees: { $exists: false } },
                { $set: { Employees: [] } }
            );
            return result.modifiedCount;
        } catch (err) {
            console.error('Migration failed:', err);
            return 0;
        }
    }
}

export default DepartmentService;

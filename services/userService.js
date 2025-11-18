import User from "../models/employee.js";
import mongoose from "mongoose";

const ObjectId = mongoose.Types.ObjectId;

class UserService {
    static async createUser(user) {
        const { Name, Surname, Department = null } = user;

        try {
            const createdUser = await User.create({
                Name,
                Surname,
                Department,
            });
            return createdUser;
        } catch (err) {
            return err;
        }
    }

    static async getAllUsers() {
        const allUsers = await User.find({});
        return allUsers;
    }

    static async getUserById(id) {
        if (!mongoose.isValidObjectId(id)) return null;
        const user = await User.findById(id);
        return user;
    }

    static async updateUserById(id, data) {
        const user = await this.getUserById(id);
        if (!user) return null;

        const allowed = ["Name", "Surname", "Department"];
        let changed = false;
        for (const key of allowed) {
            if (Object.prototype.hasOwnProperty.call(data, key)) {
                user[key] = data[key];
                changed = true;
            }
        }
        if (changed) {
            await user.save();
        }
        return user;
    }

    static async deleteUserById(id) {
        const deletedUser = await User.findOneAndDelete({ _id: new ObjectId(id) });
        return deletedUser;
    }
}

export default UserService;

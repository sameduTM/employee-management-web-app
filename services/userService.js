import User from "../models/employee.js";
import mongoose from "mongoose";

const ObjectId = mongoose.Types.ObjectId;

class UserService {
    static async createUser(user) {
        // create a user
        const { Name, Surname, Department = null } = user;

        try {
            const user = await User.insertOne({
                Name,
                Surname,
                Department,
            });
            return user;
        } catch (err) {
            return err;
        }
    }

    static async getAllUsers() {
        // get all employees
        const allUsers = await User.find({});
        return allUsers;
    }

    static async getUserById(id) {
        // get user by id
        const user = await User.findOne({ _id: new ObjectId(id) });
        return user;
    }

    static async updateUserById(id, data) {
        // update employee details by id
        const user = await this.getUserById(id);

        for (const key in data) {
            if (["Name", "Surname", "Department"].includes(key)) {
                user[key] = data[key];
                user.save();
            }
        }
    }

    static async deleteUserById(id) {
        // delete employee by id
        const deletedUser = await User.findOneAndDelete({ _id: new ObjectId(id) });
        return deletedUser;
    }
}

export default UserService;

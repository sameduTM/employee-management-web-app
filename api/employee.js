import express from "express";
import UserService from "../services/userService.js";
import DepartmentService from "../services/deptService.js";

const userAPIRouter = express.Router();

/** Define the API routes */
userAPIRouter.get('/api/', (req, res) => {
    res.json({ status: "OK" });
});

userAPIRouter.get('/api/employees', async (req, res) => {
    try {
        const employees = await UserService.getAllUsers();
        res.json(employees);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

userAPIRouter.get('/api/user/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const user = await UserService.getUserById(id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

userAPIRouter.post('/api/create-user', async (req, res) => {
    try {
        const user = req.body;
        if (!user.Name || !user.Surname) {
            return res.status(400).json({ error: 'Name and Surname are required' });
        }
        const created = await UserService.createUser(user);
        if (user.Department) {
            const dept = await DepartmentService.getDeptByName(user.Department);
            if (dept) {
                await DepartmentService.addEmployeeToDept(dept._id, created._id);
            }
        }
        res.status(201).json({ success: true, data: created });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

userAPIRouter.put('/api/update-user/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const updated = await UserService.updateUserById(id, data);
        if (!updated) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ status: "employee record update successful", data: updated });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

userAPIRouter.delete('/api/deleteUser/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await UserService.deleteUserById(id);
        if (!deleted) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ success: true, message: 'User deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default userAPIRouter;

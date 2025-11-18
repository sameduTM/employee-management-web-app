import express from "express";
import DepartmentService from "../services/deptService.js";

const departmentAPIRouter = express.Router();

departmentAPIRouter.get('/api/departments', async (req, res) => {
    try {
        const departments = await DepartmentService.getAllDepts();
        res.json(departments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

departmentAPIRouter.get('/api/getDept/:name', async (req, res) => {
    try {
        const { name } = req.params;
        const department = await DepartmentService.getDeptByName(name);
        if (!department) {
            return res.status(404).json({ error: 'Department not found' });
        }
        res.json(department);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

departmentAPIRouter.post('/api/createDept', async (req, res) => {
    try {
        const data = req.body;
        if (!data.Name) {
            return res.status(400).json({ error: 'Department name is required' });
        }
        const created = await DepartmentService.createDept(data);
        res.status(201).json({ status: "Department added successfully", data: created });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ error: "Department already exists" });
        }
        res.status(500).json({ error: err.message });
    }
});

departmentAPIRouter.put('/api/updateDept/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const updated = await DepartmentService.updateDeptByID(id, data);
        if (!updated) {
            return res.status(404).json({ error: 'Department not found' });
        }
        res.json({ status: "Department updated successfully", data: updated });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * ADMIN ONLY - Migrate existing departments to have empty Employees arrays.
 * (Run once after schema update, then can be removed)
 * @deprecated Remove this endpoint in production after schema migration is complete
 */
departmentAPIRouter.post('/api/migrate-employees', async (req, res) => {
    try {
        const count = await DepartmentService.migrateEmptyEmployees();
        res.json({ message: `Migrated ${count} departments to have Employees array` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default departmentAPIRouter;

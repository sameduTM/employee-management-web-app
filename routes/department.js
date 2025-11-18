import express from "express";
import DepartmentService from "../services/deptService.js";

const departmentRouter = express.Router();

departmentRouter.get('/departments', async (req, res) => {
    try {
        const departments = await DepartmentService.getAllDepts();
        res.render('departments.html', { title: 'Departments', departments });
    } catch (err) {
        res.status(500).render('error.html', { error: 'Failed to load departments' });
    }
});

departmentRouter.get('/getDept/:name', async (req, res) => {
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

departmentRouter.post('/createDept', async (req, res) => {
    try {
        const data = req.body;
        const created = await DepartmentService.createDept(data);
        res.status(201).json({ status: "Department added successfully", data: created });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ error: "Department already exists" });
        }
        res.status(500).json({ error: err.message });
    }
});

departmentRouter.put('/updateDept/:id', async (req, res) => {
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

export default departmentRouter;

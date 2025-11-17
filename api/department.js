import express from "express";
import DepartmentService from "../services/deptService.js";
import mongoose from "mongoose";

const departmentAPIRouter = express.Router();

departmentAPIRouter.get('/api/departments', (req, res) => {
    const departments = DepartmentService.getAllDepts();
    departments.then((data) => {
        res.json(data);
    }).catch((err) => {
        res.json(err);
    })
});

departmentAPIRouter.get('/api/getDept/:name', (req, res) => {
    const { name } = req.params;
    const department = DepartmentService.getDeptByName(name);
    department.then((data) => {
        res.json(data);
    }).catch((err) => {
        console.error(err);
    });
});

departmentAPIRouter.post('/api/createDept', (req, res) => {
    const data = req.body;
    const status = DepartmentService.createDept(data);
    status.then((data) => {
        if (data instanceof mongoose.mongo.MongoServerError) {
            return res.json({ Error: "Department already exists" });
        } if (data.message) {
            return res.json(data.message);
        } else {
            return res.json({ status: "Department added successfully" });
        }
    });
});

departmentAPIRouter.put('/api/updateDept/:id', (req, res, next) => {
    next();
});

export default departmentAPIRouter;

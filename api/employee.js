import express from "express";
import UserService from "../services/userService.js";
import DepartmentService from "../services/deptService.js";

const userAPIRouter = express.Router();

// Define the routes
userAPIRouter.get('/api/', (req, res) => {
    res.send({ status: "OK" });
});

userAPIRouter.get('/api/employees', (req, res) => {
    const allUsers = UserService.getAllUsers();
    allUsers.then((employees) => {
        res.json(employees);
    });
});

userAPIRouter.get('/api/user/:id', (req, res) => {
    const { id } = req.params;
    const user = UserService.getUserById(id);
    user.then((data) => {
        res.json(data);
    }).catch((err) => {
        res.json(err);
    });
});

userAPIRouter.get('/api/edit-user/:id', (req, res, next) => {
    const { id } = req.params;
    const user = UserService.getUserById(id);
    user.then((data) => {
        res.json(data);
    }).catch((err) => {
        res.json(err);
    });
    next();
});

userAPIRouter.post('/api/create-user', (req, res) => {
    const user = req.body;
    const { Department } = user;
    try {
        UserService.createUser(user);
        if (Department) {
            const dept = DepartmentService.getDeptByName(Department);
            dept.then((data) => {
                data.Employees.push(user.Name + ' ' + user.Surname);
                data.save();
                res.json({ success: "Department created!"});
            });
        }
    } catch (err) {
        console.log(err);
    }
});

userAPIRouter.route('/api/update-user/:id')
    .all((req, res, next) => {
        next();
    })
    .get((req, res) => {
        const data = UserService.getAllUsers();
        data.then((employees) => {
            res.render('update-user.html', { title: 'update user', employees });
        });
    })
    .put((req, res) => {
        const { id } = req.params;
        const data = req.body;
        try {
            UserService.updateUserById(id, data);
            res.json({ status: "employee record update successful" });
        } catch (err) {
            console.error(err);
        }
    });

userAPIRouter.delete('/api/deleteUser/:id', (req, res) => {
    const { id } = req.params;
    const status = UserService.deleteUserById(id);
    status.then(() => {
        res.redirect('/employees');
    }).catch((err) => {
        console.error(err);
    });
});

export default userAPIRouter;

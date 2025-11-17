import express from "express";
import UserService from "../services/userService.js";
import DepartmentService from "../services/deptService.js";

const userRouter = express.Router();

// Define the routes
userRouter.get('/', (req, res) => {
    res.render('index.html');
    // next();
});

userRouter.route('/contact', (req, res) => {
    res.render('contact.html');
});

userRouter.get('/about', (req, res) => {
    res.render('about.html');
});

userRouter.get('/employees', (req, res) => {
    const allUsers = UserService.getAllUsers();
    allUsers.then((employees) => {
        res.render('employees.html', { title: 'Employees', employees });
    });
});

userRouter.get('/user/:id', (req, res) => {
    const { id } = req.params;
    const user = UserService.getUserById(id);
    user.then((data) => {
        res.render('profile.html', { title: 'user', user: data });
    }).catch((err) => {
        res.send(err);
    });
});

userRouter.get('/edit-user/:id', (req, res) => {
    const { id } = req.params;
    const user = UserService.getUserById(id);
    user.then((data) => {
        res.render('edit-user.html', { title: 'user', user: data });
    }).catch((err) => {
        res.send(err);
    });
});

userRouter.route('/add-user')
    .get((req, res) => {
        const departments = DepartmentService.getAllDepts();
        departments.then((data) => {
            res.render('add_user.html', { title: 'Add User', departments: data });
        });
    })
    .post((req, res) => {
        const user = req.body;
        const { Department } = user;
        try {
            UserService.createUser(user);
            if (Department) {
                const dept = DepartmentService.getDeptByName(Department);
                dept.then((data) => {
                    data.Employees.push(user.Name + ' ' + user.Surname);
                    data.save();
                });
            }
            res.redirect('/employees');
        } catch (err) {
            console.log(err);
        }
    });

userRouter.route('/update-user/:id')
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


userRouter.delete('/deleteUser/:id', (req, res) => {
    const { id } = req.params;
    const status = UserService.deleteUserById(id);
    status.then(() => {
        res.redirect('/employees');
    }).catch((err) => {
        console.error(err);
    });
});

export default userRouter;

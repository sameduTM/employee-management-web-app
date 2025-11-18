import express from "express";
import UserService from "../services/userService.js";
import DepartmentService from "../services/deptService.js";

const userRouter = express.Router();

/** Define the routes */
userRouter.get('/', (req, res) => {
    res.render('index.html');
});

userRouter.route('/contact', (req, res) => {
    res.render('contact.html');
});

userRouter.get('/about', (req, res) => {
    res.render('about.html');
});

userRouter.get('/employees', async (req, res) => {
    try {
        const employees = await UserService.getAllUsers();
        res.render('employees.html', { title: 'Employees', employees });
    } catch (err) {
        res.status(500).render('error.html', { error: 'Failed to load employees' });
    }
});

userRouter.get('/user/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const user = await UserService.getUserById(id);
        if (!user) {
            return res.status(404).render('error.html', { error: 'User not found' });
        }
        res.render('profile.html', { title: 'user', user });
    } catch (err) {
        res.status(500).render('error.html', { error: 'Failed to load user' });
    }
});

userRouter.get('/edit-user/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const user = await UserService.getUserById(id);
        if (!user) {
            return res.status(404).render('error.html', { error: 'User not found' });
        }
        res.render('edit-user.html', { title: 'user', user });
    } catch (err) {
        res.status(500).render('error.html', { error: 'Failed to load user' });
    }
});

userRouter.route('/add-user')
    .get(async (req, res) => {
        try {
            const departments = await DepartmentService.getAllDepts();
            res.render('add_user.html', { title: 'Add User', departments });
        } catch (err) {
            res.status(500).render('error.html', { error: 'Failed to load departments' });
        }
    })
    .post(async (req, res) => {
        try {
            const user = req.body;
            const created = await UserService.createUser(user);
            if (user.Department) {
                const dept = await DepartmentService.getDeptByName(user.Department);
                if (dept) {
                    await DepartmentService.addEmployeeToDept(dept._id, created._id);
                }
            }
            res.redirect('/employees');
        } catch (err) {
            res.status(400).render('error.html', { error: err.message });
        }
    });

userRouter.route('/update-user/:id')
    .get(async (req, res) => {
        try {
            const employees = await UserService.getAllUsers();
            res.render('update-user.html', { title: 'update user', employees });
        } catch (err) {
            res.status(500).render('error.html', { error: 'Failed to load employees' });
        }
    })
    .put(async (req, res) => {
        try {
            const { id } = req.params;
            const data = req.body;
            const updated = await UserService.updateUserById(id, data);
            if (!updated) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json({ status: "employee record update successful" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

userRouter.delete('/deleteUser/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await UserService.deleteUserById(id);
        if (!deleted) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.redirect('/employees');
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default userRouter;

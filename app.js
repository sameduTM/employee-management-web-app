import express from 'express';
import nunjucks from 'nunjucks';
import path from 'path';
import { fileURLToPath } from 'url';
import UserService from './services/userService.js';
import DepartmentService from './services/deptService.js';
import mongoose from 'mongoose';

const port = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// parsing application json
app.use(express.json());
// for parsing application/x-www-form-urlencoded (from HTML forms)
app.use(express.urlencoded({ extended: true }));

// serve static files from the 'routes' directory
app.use(express.static(path.join(__dirname, 'routes', 'static')));

// Configure nunjucks
nunjucks.configure(path.join(__dirname, 'routes', 'templates'), {
    autoescape: true,
    express: app,
});

app.set('view engine', 'html');

app.get('/', (req, res) => {
    res.render('index.html');
});

app.get('/about', (req, res) => {
    res.render('about.html', { title: 'About' })
});

app.get('/employees', (req, res) => {
    const allUsers = UserService.getAllUsers();

    allUsers.then((data) => {
        res.render('employees.html', { title: 'Employees', employees: data },);
    });
});

app.get('/user/:id', (req, res) => {
    const { id } = req.params;
    const user = UserService.getUserById(id);

    user.then((data) => {
        res.render('profile.html', { title: 'user', user: data })
    }).catch((err) => {
        res.send(err);
    });
});

app.get('/edit-user/:id', (req, res) => {
    const { id } = req.params;
    const user = UserService.getUserById(id);

    user.then((data) => {
        res.render('edit-user.html', { title: 'user', user: data });
    }).catch((err) => {
        res.send(err);
    });
});

app.get('/add-user', (req, res) => {
    const departments = DepartmentService.getAllDepts();

    departments.then((data) => {
        res.render('add_user.html', { title: 'Add User', departments: data });
    });
});

app.post('/add-user', (req, res) => {
    const user = req.body;
    const { Department } = user;

    if (user) {
        UserService.createUser(user);
        if (Department) {
            const dept = DepartmentService.getDeptByName(Department);
            dept.then((data) => {
                data.Employees.push(user.Name + ' ' + user.Surname);
                data.save();
            });
        }
    }
    res.redirect('/employees');
});

app.get('/update-user', (req, res) => {
    const data = UserService.getAllUsers();
     employees.then((employees) => {
        res.render('update-user.html', { title: 'update user', employees })
     });
});

app.put('/updateUser/:id', (req, res) => {
    const { id } = req.params;
    const data = req.body;

    try {
        const status = UserService.updateUserById(id, data);
        res.json({ status: "employee record update successful" });
    } catch (err) {
        console.error(err);
    }
});

app.delete('/deleteUser/:id', (req, res) => {
    const { id } = req.params;
    const status = UserService.deleteUserById(id);

    res.json(status);
});

app.get('/departments', (req, res) => {
    const data = DepartmentService.getAllDepts();

    data.then((data) => {
        res.render('departments.html', { title: 'Departments', data });
    }).catch((err) => {
        res.json(err);
    });
});

app.get('/getDept/:name', (req, res) => {
    const { name } = req.params;
    const dept = DepartmentService.getDeptByName(name);

    dept.then((data) => {
        res.json(data);
    }).catch((err) => {
        console.error(err);
    })
});

app.post('/createDept', (req, res) => {
    const data = req.body;
    const status = DepartmentService.createDept(data);

    status.then((data) => {
        if (data instanceof mongoose.mongo.MongoServerError) {
            return res.json({ Error: "Departmet already exists" })
        }
        res.json({ status: "Department added successfully" });
    });
});

app.post('/updateDept/:id', (req, res) => {
    const { id } = req.params;
    const data = req.body;
});

app.get('/contact', (req, res) => {
    res.render('contact.html');
});

app.listen(port, () => {
    console.log('...');
});

export default app;

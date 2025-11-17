import express from 'express';
import nunjucks from 'nunjucks';
import path from 'path';
import process from 'process';
import { fileURLToPath } from 'url';
import db from './config/db.js';
import departmentAPIRouter from './api/department.js';
import departmentRouter from './routes/department.js';
import userRouter from './routes/user.js';
import userAPIRouter from './api/employee.js';

const port = process.env.PORT || 5000;
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

app.use(userRouter);
app.use(userAPIRouter);

app.use(departmentRouter);
app.use(departmentAPIRouter);

app.listen(port, (err) => {
    if (err) {
        console.error(err);
    } else {
        console.log("...");
    }
});

export default app;

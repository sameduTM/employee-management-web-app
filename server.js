import express from 'express';
import nunjucks from 'nunjucks';
import path from 'path';
import process from 'process';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Initialize DB (side-effect import)
 */
import './config/db.js';
import departmentAPIRouter from './api/department.js';
import departmentRouter from './routes/department.js';
import userRouter from './routes/user.js';
import userAPIRouter from './api/employee.js';

const port = process.env.PORT || 5000;
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** Parse application/json request bodies */
app.use(express.json());
/** Parse application/x-www-form-urlencoded (HTML form) request bodies */
app.use(express.urlencoded({ extended: true }));

/** Serve static files from the top-level `static` directory */
app.use(express.static(path.join(__dirname, 'routes','static')));

/** Configure Nunjucks (templates live in `routes/templates`) */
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
        console.log(`Server running on port ${port}`);
    }
});

export default app;

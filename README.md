# Employee Management Web App

A full-stack CRUD (Create, Read, Update, Delete) employee and department management web application built with **Node.js**, **Express**, **MongoDB**, and **Nunjucks** templates.

## Features

- **Employee Management**: Create, view, edit, and delete employee records.
- **Department Management**: Manage departments and link employees to them.
- **Dual Interface**: Both HTML web pages and REST API endpoints.
- **Responsive Design**: Server-rendered templates with static CSS/JS.
- **Docker Support**: Containerized setup with MongoDB service.
- **Semistandard Linting**: ESLint with semistandard style configuration.

## Prerequisites

- **Node.js** v16+ (check with `node --version`)
- **npm** v7+ (check with `npm --version`)
- **MongoDB** v4.4+ (local instance or via Docker)
- **Docker** and **Docker Compose** (optional, for containerized setup)

## Environment Setup

### Local Development

1. **Clone and setup**:
   ```bash
   git clone <repo-url>
   cd employee-management-web-app
   cp .env.example .env
   ```

2. **Configure `.env`**:
   ```bash
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/apolloniaDP
   ```
   Adjust `MONGO_URI` if your MongoDB instance runs on a different host/port.

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:5000`.

5. **Start production server**:
   ```bash
   npm start
   ```

### Docker Setup

1. **Build and run with Docker Compose**:
   ```bash
   docker-compose up --build
   ```
   This starts both the Node.js app (port 5000) and MongoDB (port 27017).

2. **Configure `.env` for Docker**:
   ```bash
   PORT=5000
   MONGO_URI=mongodb://mongo:27017/apolloniaDP
   ```
   Note: Use `mongo` as the hostname (the Docker service name).

3. **Stop services**:
   ```bash
   docker-compose down
   ```

## Web Interface

Access the app in your browser:

- **Home**: `http://localhost:5000/`
- **Employees**: `http://localhost:5000/employees`
- **Add Employee**: `http://localhost:5000/add-user`
- **Edit Employee**: `http://localhost:5000/edit-user/:id`
- **View Profile**: `http://localhost:5000/user/:id`
- **Departments**: `http://localhost:5000/departments`

## API Endpoints

### Employees

- **GET** `/api/employees` — Fetch all employees
  ```bash
  curl http://localhost:5000/api/employees
  ```

- **GET** `/api/user/:id` — Fetch employee by ID
  ```bash
  curl http://localhost:5000/api/user/507f1f77bcf86cd799439011
  ```

- **POST** `/api/create-user` — Create a new employee
  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -d '{"Name":"John","Surname":"Doe","Department":"Engineering"}' \
    http://localhost:5000/api/create-user
  ```

- **PUT** `/api/update-user/:id` — Update an employee
  ```bash
  curl -X PUT \
    -H "Content-Type: application/json" \
    -d '{"Name":"Jane","Surname":"Smith"}' \
    http://localhost:5000/api/update-user/507f1f77bcf86cd799439011
  ```

- **DELETE** `/api/deleteUser/:id` — Delete an employee
  ```bash
  curl -X DELETE http://localhost:5000/api/deleteUser/507f1f77bcf86cd799439011
  ```

### Departments

- **GET** `/api/departments` — Fetch all departments
  ```bash
  curl http://localhost:5000/api/departments
  ```

- **GET** `/api/getDept/:name` — Fetch department by name
  ```bash
  curl http://localhost:5000/api/getDept/Engineering
  ```

- **POST** `/api/createDept` — Create a new department
  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -d '{"Name":"Sales"}' \
    http://localhost:5000/api/createDept
  ```

## Project Structure

```
employee-management-web-app/
├── app.js                      # Express server entry point
├── config/
│   └── db.js                   # MongoDB connection setup
├── models/
│   ├── employee.js             # Employee schema
│   └── department.js           # Department schema (Employees field with ObjectId refs)
├── services/
│   ├── userService.js          # Employee business logic
│   └── deptService.js          # Department business logic (with population)
├── routes/
│   ├── user.js                 # Employee web routes (HTML)
│   └── department.js           # Department web routes (HTML)
├── api/
│   ├── employee.js             # Employee REST API routes
│   └── department.js           # Department REST API routes
├── static/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── templates/              # Nunjucks HTML templates
│       ├── base.html
│       ├── employees.html
│       ├── add_user.html
│       ├── edit-user.html
│       ├── profile.html
│       ├── departments.html
│       ├── index.html
│       ├── about.html
│       └── contact.html
├── .env.example                # Environment variables template
├── .eslintrc.cjs               # ESLint + semistandard configuration
├── package.json                # Node.js dependencies
├── Dockerfile                  # Container image definition
├── docker-compose.yml          # Multi-container orchestration
└── README.md                   # This file
```

## Development Workflow

### Architecture & Best Practices

This codebase follows modern Node.js patterns:

- **Async/Await**: All database operations use `async/await` for clean, readable code
- **Service Layer**: Business logic separated in `services/` for reusability and testability
- **HTTP Status Codes**: Proper REST conventions (201 for create, 404 for not found, 500 for errors)
- **Error Handling**: Try/catch blocks in all route handlers with meaningful error messages
- **Data Integrity**: Employees linked via MongoDB ObjectId references (not strings) for relational integrity
- **API vs Web Routes**: Clear separation — API routes return JSON, web routes render HTML
- **Code Style**: Enforced via ESLint + semistandard (run `npm run lint`)

### Linting and Code Style

Run ESLint to check code style (semistandard):
```bash
npm run lint
```

Auto-fix linting issues:
```bash
npx eslint . --ext .js --fix
```

### Running Tests

Currently, no tests are configured. To add tests:
```bash
npm install --save-dev jest
```

Then update `package.json`:
```json
"test": "jest"
```

Run with:
```bash
npm test
```

### Git Hooks (Optional)

To auto-lint before commit, install **husky** and **lint-staged**:
```bash
npm install --save-dev husky lint-staged
npx husky install
```

Then add a pre-commit hook in `.husky/pre-commit`:
```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"
npx lint-staged
```

## Troubleshooting

### MongoDB Connection Fails
- Ensure MongoDB is running on `localhost:27017` (local) or `mongo:27017` (Docker).
- Check `MONGO_URI` in `.env` matches your setup.
- Verify MongoDB credentials if authentication is enabled.

### Port Already in Use
- Change `PORT` in `.env` (e.g., `PORT=3000`).
- Or kill the process: `lsof -ti:5000 | xargs kill -9` (macOS/Linux).

### Static Files / Templates Not Loading
- Ensure `static/` folder exists and contains `css/`, `js/`, and `templates/`.
- Check that paths in `app.js` point to the correct directories.

## Future Improvements

- [x] Add async/await and proper error handling (completed)
- [x] Return HTTP status codes (201, 400, 404, 500) (completed)
- [x] Replace string arrays with ObjectId references in department employees (completed)
- [ ] Add input validation and sanitization (express-validator, Joi)
- [ ] Normalize schema field names to camelCase
- [ ] Add centralized error-handling middleware
- [ ] Implement basic unit and integration tests
- [ ] Add rate limiting and CORS middleware (helmet)
- [ ] Set up CI/CD pipeline (GitHub Actions)
- [ ] Add authentication and authorization (JWT, roles)

## First-Time Production Setup

After deploying to production, run this **one-time migration** to initialize Employees arrays in existing departments:

```bash
curl -X POST https://your-domain.com/api/migrate-employees
```

This populates the `Employees` field in all existing department documents. You can remove this endpoint afterward.

## License

This project is licensed under the ISC License.

## Contributing

Contributions are welcome! Please:
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/my-feature`).
3. Commit changes (`git commit -m 'Add my feature'`).
4. Push to the branch (`git push origin feature/my-feature`).
5. Open a pull request.

## Contact

For questions or feedback, please open an issue on the repository.
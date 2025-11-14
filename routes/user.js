import app from "../app.js";

app.get('/', (req, res) => {
    res.send('Connected to all Users');
});
/* eslint-env node */
import { connect } from 'mongoose';

const defaultServer = 'localhost:27017';
const defaultDatabase = 'apolloniaDP';

const mongoUri = (globalThis.process && globalThis.process.env && globalThis.process.env.MONGO_URI) || `mongodb://${defaultServer}/${defaultDatabase}`;

class Database {
    constructor() {
        this._connect();
    }
    _connect() {
        connect(mongoUri)
        .then(() => {
            console.log('Database connection successful');
        })
        .catch((err) => {
            console.error('Database connection error:', err);
        });
    }
}

export default new Database();

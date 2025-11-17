import { connect } from 'mongoose';

const server = "localhost:27017";
const database = "apolloniaDP";

class Database {
    constructor() {
        this._connect();
    }

    _connect() {
        connect(`mongodb://${server}/${database}`)
        .then(() => {
            console.log('Database connection successful');
        })
        .catch((err) => {
            console.error('Database connection error:', err);
        });
    }
}

export default new Database();

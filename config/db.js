import { connect } from 'mongoose';

const server = "127.0.0.1:27017";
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
            console.error('Database connection error');
        });
    }
}

export default new Database();

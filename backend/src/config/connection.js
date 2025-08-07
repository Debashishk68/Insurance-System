const mongoose = require('mongoose');

async function connectMongoDb(url) {
    return mongoose.connect(`${url}/Insurance`).then(console.log("Mongo Db connected"))
}
module.exports={connectMongoDb}

const db = mongoose.connection;

const mongoose = require('mongoose');

let connectToDatabase = async () => {
    try{
        const user = process.env.MONGODB_USER
        const password = process.env.MONGODB_PASSWORD
        await mongoose.connect(`mongodb+srv://${user}:${password}@crud.7ev5arv.mongodb.net/?retryWrites=true&w=majority&appName=CRUD`);
        console.log('Connected to MongoDB');
    } catch(error) {
        console.error(`Failed to connect to database ${error.message}`);
    }
}

module.exports =  connectToDatabase;
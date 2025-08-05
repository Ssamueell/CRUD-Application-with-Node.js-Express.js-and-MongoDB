const mongoose = require('mongoose');

let connectToDatabase = async (user, password) => {
    try{
        const user = process.env.MONGODB_USER
        const password = process.env.MONGODB_PASSWORD
        await mongoose.connect(`mongodb+srv://admin:${password}@cursonodejs.bpx4rhn.mongodb.net/${user}?retryWrites=true&w=majority&appName=CursoNodejs`);
        console.log('Connected to MongoDB');
    } catch(error) {
        console.error(`Failed to connect to database ${error.message}`);
    }
}

module.exports =  connectToDatabase 
const express = require('express');
const customerModel = require('../src/models/usermodels');
const app = express();

//Middleware to parse the JSON
app.use(express.json());

app.get('/users', async (req, res) => {
    try{
        const user = await customerModel.find({});
        res.status(200).json(user);
    } catch(error) {
        res.status(500).send(error.message);
    }
});

app.post('/users', async (req, res) => {
    try{
        const user = await customerModel.create(req.body);
        res.status(201).json(user);
    } catch(error) {
        res.status(500).send(error.message);
    }
});

app.patch('/users/:id', async(req, res) => {
    try{
        const id = req.params.id;
        const user = await customerModel.findByIdAndUpdate(id, req.body, {new: true});
        res.status(200).json(user);
    } catch(error) {
        
    }
});

app.delete('/users/:id', async(req, res) => {
    try {
        const id = req.params.id;
        const user = await customerModel.findByIdAndDelete(id, req.body);
        res.status(200).send(console.log(`User ${id} deleted`));
    } catch(error) {
        res.status(500).send(error.message);
    }
});

const port = 8080;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
const express = require('express');
const app = express();
const db = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const port = process.env.port || 3000;

app.use(express.json());
app.use(cors());

db.connect(process.env.connection_string).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.log(err);
});

app.get('/', (req, res) => {
    res.send({message: 'Hello World'});
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
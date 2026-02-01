const express = require('express');
const mongoose = require('mongoose');
const ejs = require('ejs');
const productRoute = require('./routes/productRoute');

const app = express();

app.set('view engine','ejs');
app.use(express.urlencoded({extended:true}));
app.use("/uploads", express.static("uploads"))


const PORT = 3000

app.get('/',(req,res) => {
    res.send('Hello World');
})

app.use('/products', productRoute);

//connection to mongodb
const mongoURL = 'mongodb+srv://mufeedha059_db_user:mufeedha9633@cluster0.h5rg4nq.mongodb.net/mydatabase'

//connect to mongodb
mongoose.connect(mongoURL)
.then(() => {
    console.log('connected to MongoDB');
}).catch((error) => {
    console.error('Error connecting to MongoDB', error);
    
})








app.listen(PORT,() => {
    console.log(`Example app listening at http://localhost:${PORT}`);  //starts the server
});
const express = require('express');
const app = express();
const PORT = 3000;

const logger = require('./Routes/logger');
const errorHandler = require('./Routes/errorHandler');

app.use(express.json());
app.use(logger);          //Applt logger to all routes     

//Normal routes
app.get('/data',(req,res) =>{
    res.json({ info: 'Here is your data'});
});

//Route that intentionally triggers an error
app.get('/error',(req,res,next) =>{
    const err = new Error('somethings went wrong!');
    err.status = 400;
    next(err);       //Pass error to error handler
});

//Error handler must be LAST , after all routes
app.use(errorHandler);

app.listen(PORT, () =>{
    console.log(`server running on http://localhost:${PORT}`);
});
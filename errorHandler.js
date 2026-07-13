//errorHandler.js - catches error from any route
function errorHandler(err,req,res,next){

    console.error('Error:',err.message);
    res.ststus(err.status || 500).json({
        error: err.message || 'Internal Server Error'
    });
}

module.exports = errorHandler;
function errorHandler(err, req, res, next){
    if(res.headersSent) return next(err);

    if (err.type === 'entity.parse.failed'){
        return res.status(400).json({errors:{status:400,message:'Invalid JSON'}});
    }

    console.error(err);
    res.status(500).json({errors:{ status: 500, message:'Internal server error', requestId:req.id}});
}
 
module.exports = errorHandler;
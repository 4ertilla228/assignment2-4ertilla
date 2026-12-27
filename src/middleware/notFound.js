function notFound(req,res){
    res.status(404).json({errors: { status: 404, message: 'Route not found' }})
}
module.exports = notFound;
function methodNotAllowed(allowed){
    return (req,res)=> {
        res.set('Allow', allowed.join(', '));
        res.status(405).json({errors:{status:405,message:'Method not allowed'}})
    };
}

module.exports = methodNotAllowed;
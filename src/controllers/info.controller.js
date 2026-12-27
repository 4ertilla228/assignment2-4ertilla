function info(req, res){
    res.json({
        data: {
            fullName: 'Baiguzhinov Alan',
            group: 'SE-2531',
            variant: 8,
            resource: 'contacts',
            endpoints: [
                'GET /',
                'GET /api/contacts (filter: ?group=family|friends|work)',
                'GET /api/contacts/:id',
                'POST /api/contacts',
                'PUT /api/contacts/:id',
                'PATCH /api/contacts/:id',
                'DELETE /api/contacts/:id',
            ],
        },
    });
}

module.exports = {info}
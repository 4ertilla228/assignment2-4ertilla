const model = require('../models/contacts.model');
const { replace, update } = require('../models/contacts.model');

function sendNotFound(res){
    res.status(404).json({errors: {status: 404, message:'Contact not found'}});
}

async function list(req,res){
    const contacts = await model.findAll(req.query.group);
    res.json({count: contacts.length, data: contacts});
}

async function getOne(req, res){
    const contact = await model.findById(req.params.id);
    if (!contact) return sendNotFound(res);
    res.json({ data: contact});
}

async function create(req, res){
    const contact = await model.replace(req.params.id, req.body);
    if (!contact) return sendNotFound(res);
    res.json({ data: contact });
}

async function remove(req, res){
    const removed = await model.remove(req.params.id);
    if (!removed) return sendNotFound(res);
    res.status(204).end();
}

module.exports = { list, getOne, create, replace, update, remove};
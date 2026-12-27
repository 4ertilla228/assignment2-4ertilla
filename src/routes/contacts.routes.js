const express = require('express');
const controller = require('../controllers/contacts.controller');
const model = require('../models/contacts.model');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();


router
    .route('/')
    .get(controller.list)
    .post(validate(model.validateFull), controller.create)
    .all(methodNotAllowed(['GET', 'POST']));

router
    .route('/:id')
    .get(controller.getOne)
    .put(validate(model.validateFull), controller.replace)
    .patch(validate(model.validatePartial), controller.update)
    .delete(controller.remove)
    .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELEETE']));

    
module.exports = router;
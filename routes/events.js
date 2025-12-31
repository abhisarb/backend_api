const express = require('express');
const router = express.Router();
const {
    getEventById,
    getEvents,
    createEvent,
    updateEvent,
    deleteEvent,
} = require('../controllers/eventController');

router.get('/', (req, res, next) => {
    if (req.query.id) {
        return getEventById(req, res, next);
    }
    return getEvents(req, res, next);
});

router.post('/', createEvent);

router.put('/:id', updateEvent);

router.delete('/:id', deleteEvent);

module.exports = router;

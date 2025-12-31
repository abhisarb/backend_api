const { ObjectId } = require('mongodb');
const { getDB } = require('../config/database');

const getEventById = async (req, res, next) => {
    try {
        const { id } = req.query;

        if (!id) {
            return res.status(400).json({
                success: false,
                error: { message: 'Event ID is required' },
            });
        }

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                error: { message: 'Invalid Event ID format' },
            });
        }

        const db = getDB();
        const event = await db.collection('events').findOne({ _id: new ObjectId(id) });

        if (!event) {
            return res.status(404).json({
                success: false,
                error: { message: 'Event not found' },
            });
        }

        res.status(200).json({
            success: true,
            data: event,
        });
    } catch (error) {
        next(error);
    }
};

const getEvents = async (req, res, next) => {
    try {
        const { type = 'latest', limit = 5, page = 1 } = req.query;

        const pageNum = parseInt(page, 10);
        const limitNum = parseInt(limit, 10);
        const skip = (pageNum - 1) * limitNum;

        const db = getDB();
        const eventsCollection = db.collection('events');

        let query = {};
        let sort = { _id: -1 };

        if (type === 'latest') {
            sort = { _id: -1 };
        }

        const events = await eventsCollection
            .find(query)
            .sort(sort)
            .skip(skip)
            .limit(limitNum)
            .toArray();

        const total = await eventsCollection.countDocuments(query);

        res.status(200).json({
            success: true,
            data: {
                events,
                pagination: {
                    page: pageNum,
                    limit: limitNum,
                    total,
                    pages: Math.ceil(total / limitNum),
                },
            },
        });
    } catch (error) {
        next(error);
    }
};

const createEvent = async (req, res, next) => {
    try {
        const eventData = req.body;

        if (!eventData.name) {
            return res.status(400).json({
                success: false,
                error: { message: 'Event name is required' },
            });
        }

        const db = getDB();
        const eventsCollection = db.collection('events');

        const newEvent = {
            ...eventData,
            type: eventData.type || 'event',
            uid: eventData.uid || '18',
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        const result = await eventsCollection.insertOne(newEvent);

        const createdEvent = await eventsCollection.findOne({ _id: result.insertedId });

        res.status(201).json({
            success: true,
            message: 'Event created successfully',
            data: createdEvent,
        });
    } catch (error) {
        next(error);
    }
};

const updateEvent = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                error: { message: 'Invalid Event ID format' },
            });
        }

        delete updateData._id;

        const db = getDB();
        const eventsCollection = db.collection('events');

        const result = await eventsCollection.findOneAndUpdate(
            { _id: new ObjectId(id) },
            {
                $set: {
                    ...updateData,
                    updatedAt: new Date(),
                },
            },
            { returnDocument: 'after' }
        );

        if (!result.value) {
            return res.status(404).json({
                success: false,
                error: { message: 'Event not found' },
            });
        }

        res.status(200).json({
            success: true,
            message: 'Event updated successfully',
            data: result.value,
        });
    } catch (error) {
        next(error);
    }
};

const deleteEvent = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                error: { message: 'Invalid Event ID format' },
            });
        }

        const db = getDB();
        const eventsCollection = db.collection('events');

        const result = await eventsCollection.deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                error: { message: 'Event not found' },
            });
        }

        res.status(200).json({
            success: true,
            message: 'Event deleted successfully',
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getEventById,
    getEvents,
    createEvent,
    updateEvent,
    deleteEvent,
};

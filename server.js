require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, closeDB } = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

const eventRoutes = require('./routes/events');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.json({
        message: 'NodeBB Assessment API',
        version: '1.0.0',
        endpoints: {
            events: '/api/v3/app/events',
        },
    });
});

app.get('/api/v3/app', (req, res) => {
    res.json({
        message: 'NodeBB API v3',
        availableEndpoints: [
            {
                resource: 'Events',
                baseUrl: '/api/v3/app/events',
                methods: ['GET', 'POST', 'PUT', 'DELETE'],
                description: 'Event management CRUD operations',
            },
        ],
        documentation: 'See README.md and API_TESTING_GUIDE.md for details',
    });
});

app.use('/api/v3/app/events', eventRoutes);

app.use(errorHandler);

const startServer = async () => {
    try {
        await connectDB();

        const server = app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📚 API Base: http://localhost:${PORT}/api/v3/app`);
        });

        process.on('SIGINT', async () => {
            console.log('\n🛑 Shutting down gracefully...');
            await closeDB();
            server.close(() => {
                console.log('✅ Server closed');
                process.exit(0);
            });
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

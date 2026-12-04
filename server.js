import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to TripTidy AI Backend!');
});

// Health check API
app.get('/api/health', (req, res) => {
    res.json({
        message: 'TripTidy AI Backend is working successfully!'
    });
});

// Travel planning API
app.post('/api/trips', (req, res) => {

    const { destination, travellers, days, budget } = req.body;

    // Validate input
    if (!destination || !travellers || !days || !budget) {
        return res.status(400).json({
            message: 'Please provide all travel details'
        });
    }

    // Convert values into numbers
    const numberOfTravellers = Number(travellers);
    const numberOfDays = Number(days);
    const totalBudget = Number(budget);

    // Validate numbers
    if (
        !Number.isInteger(numberOfTravellers) ||
        !Number.isInteger(numberOfDays) ||
        numberOfTravellers < 1 ||
        numberOfDays < 1 ||
        !Number.isFinite(totalBudget) ||
        totalBudget <= 0
    ) {
        return res.status(400).json({
            message: 'Please enter valid travellers, days and budget'
        });
    }

    // Calculate budget
    const travelCost = totalBudget * 0.30;
    const hotelCost = totalBudget * 0.35;
    const foodCost = totalBudget * 0.20;
    const activityCost = totalBudget * 0.15;

    // Generate itinerary
    const itinerary = Array.from(
        { length: numberOfDays },
        (_, index) => ({
            day: index + 1,
            morning: `Explore popular places in ${destination}`,
            afternoon: `Enjoy local food and sightseeing in ${destination}`,
            evening: 'Relax and explore the local market'
        })
    );

    // Generate packing checklist
    const packingChecklist = [
        'Clothes',
        'Mobile phone and charger',
        'Personal ID proof',
        'Toiletries',
        'Medicines and first-aid kit',
        'Water bottle',
        'Comfortable footwear'
    ];

    // Final trip plan
    const tripPlan = {
        destination,
        travellers: numberOfTravellers,
        days: numberOfDays,

        budget: {
            total: totalBudget,
            travel: travelCost,
            hotel: hotelCost,
            food: foodCost,
            activities: activityCost
        },

        itinerary,

        packingChecklist,

        message: 'Your trip plan generated successfully!'
    };

    // Send response
    res.status(200).json(tripPlan);

});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`TripTidy AI server running on port ${PORT}`);
});
import { useState } from 'react';
import './App.css';

function App() {

  // Store travel form details
  const [destination, setDestination] = useState('');
  const [travellers, setTravellers] = useState('');
  const [days, setDays] = useState('');
  const [budget, setBudget] = useState('');

  // Store backend response
  const [tripDetails, setTripDetails] = useState(null);

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle form submission
  async function handleSubmit(event) {

    event.preventDefault();

    setLoading(true);
    setError('');
    setTripDetails(null);

    try {

      // Send data to backend
      const response = await fetch('http://localhost:5000/api/trips', {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          destination,
          travellers,
          days,
          budget
        })

      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to generate trip plan');
      }

      // Store backend response
      setTripDetails(data);

    } catch (error) {

      setError(error.message);
      console.log(error);

    } finally {

      setLoading(false);

    }
  }

  return (

    <div className="app">

      {/* Navigation Bar */}

      <nav className="navbar">

        <h2>✈️ TripTidy AI</h2>

        <div>
          <a href="/">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

      </nav>


      {/* Hero Section */}

      <section className="hero">

        <h1>Explore the World with TripTidy AI</h1>

        <p>
          Plan your perfect trip with AI-powered travel
          recommendations and smart budget planning.
        </p>


        {/* Travel Form */}

        <form className="trip-form" onSubmit={handleSubmit}>

          <label>Destination</label>

          <input
            type="text"
            placeholder="Where do you want to go?"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            required
          />


          <label>Number of Travellers</label>

          <input
            type="number"
            placeholder="Enter travellers"
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
            min="1"
            required
          />


          <label>Number of Days</label>

          <input
            type="number"
            placeholder="Enter trip duration"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            min="1"
            required
          />


          <label>Your Budget (₹)</label>

          <input
            type="number"
            placeholder="Enter your budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            min="1"
            required
          />


          <button type="submit" disabled={loading}>

            {loading ? 'Generating...' : 'Generate My Trip Plan'}

          </button>

        </form>


        {/* Error Message */}

        {error && (

          <p style={{ color: 'red', marginTop: '20px' }}>
            {error}
          </p>

        )}


        {/* Trip Plan Result */}

        {tripDetails && (

          <div className="result">

            <h2>🎉 Your Trip Plan</h2>

            <p>{tripDetails.message}</p>


            {/* Trip Details */}

            <h3>📍 Trip Details</h3>

            <p>
              <strong>Destination:</strong> {tripDetails.destination}
            </p>

            <p>
              <strong>Travellers:</strong> {tripDetails.travellers}
            </p>

            <p>
              <strong>Number of Days:</strong> {tripDetails.days}
            </p>

            <p>
              <strong>Total Budget:</strong> ₹{tripDetails.budget.total.toLocaleString('en-IN')}
            </p>


            <hr />


            {/* Itinerary */}

            <h3>📅 Your Travel Itinerary</h3>

            {tripDetails.itinerary.map((item) => (

              <div className="day-card" key={item.day}>

                <h4>Day {item.day}</h4>

                <p>🌅 Morning: {item.morning}</p>

                <p>☀️ Afternoon: {item.afternoon}</p>

                <p>🌙 Evening: {item.evening}</p>

              </div>

            ))}


            <hr />


            {/* Budget Breakdown */}

            <h3>💰 Estimated Budget Breakdown</h3>

            <p>
              Travel: ₹{tripDetails.budget.travel.toLocaleString('en-IN')}
            </p>

            <p>
              Hotel: ₹{tripDetails.budget.hotel.toLocaleString('en-IN')}
            </p>

            <p>
              Food: ₹{tripDetails.budget.food.toLocaleString('en-IN')}
            </p>

            <p>
              Activities: ₹{tripDetails.budget.activities.toLocaleString('en-IN')}
            </p>


            <hr />


            {/* Packing Checklist */}

            <h3>🎒 Packing Checklist</h3>

            <ul>

              {tripDetails.packingChecklist.map((item, index) => (

                <li key={index}>{item}</li>

              ))}

            </ul>

          </div>

        )}

      </section>


      {/* About Section */}

      <section id="about" className="hero">

        <h2>About TripTidy AI</h2>

        <p>
          TripTidy AI helps travellers plan their journeys,
          manage expenses and prepare personalized travel plans.
        </p>

      </section>


      {/* Contact Section */}

      <section id="contact" className="hero">

        <h2>Contact Us</h2>

        <p>Plan smarter. Travel better. Enjoy every journey!</p>

      </section>

    </div>

  );

}

export default App;
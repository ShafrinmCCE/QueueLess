import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="hero">

            <div className="hero-content">
                <p className="tagline">
                    SMART FOOD ORDERING FOR CAMPUS LIFE
                </p>

                <h1>
                    Hungry? <span>Skip the Queue.</span>
                </h1>

                <h2>
                    Order Smart. Eat Fresh. Save Time.
                </h2>

                <p className="description">
                    Your favourite campus food, just a few clicks away.
                    Browse the menu, place your order and track your
                    token without waiting in long canteen queues.
                </p>

                <Link to="/menu" className="explore-btn">
                    Explore Menu →
                </Link>
            </div>

        </div>
    )
}

export default Home
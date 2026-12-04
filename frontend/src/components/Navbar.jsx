import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="logo">QueueLess</Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/menu">Explore Menu</Link>
                <Link to="/login" className="signin-btn">Sign In</Link>
                <Link to="/cart">My Cart</Link>
            </div>
        </nav>
    )
}

export default Navbar
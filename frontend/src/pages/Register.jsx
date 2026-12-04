import { Link } from 'react-router-dom'

function Register() {
    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>Create Account</h1>
                <p>Join QueueLess and skip the canteen queues!</p>

                <form>
                    <label>Full Name</label>
                    <input type="text" placeholder="Enter your name" />

                    <label>Email Address</label>
                    <input type="email" placeholder="Enter your email" />

                    <label>Password</label>
                    <input type="password" placeholder="Create a password" />

                    <button type="submit">Register</button>
                </form>

                <p className="auth-footer">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </div>
        </div>
    )
}

export default Register
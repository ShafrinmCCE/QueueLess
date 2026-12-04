import { Link } from 'react-router-dom'

function Login() {
    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>Welcome Back!</h1>
                <p>Sign in to continue ordering your favourite food.</p>

                <form>
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                    />

                   <button type="submit">Login</button>
                </form>

                <p className="auth-footer">
                    Don't have an account?
                    <Link to="/register"> Create Account</Link>
                </p>

            </div>
        </div>
    )
}

export default Login
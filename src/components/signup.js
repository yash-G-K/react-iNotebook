import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = (props) => {
    const [credentials, setCredentials] = useState({ name: "", email: "", password: "", cpassword: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    let navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Get form data directly from the form
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const password = formData.get('password');
        const cpassword = formData.get('cpassword');

        // Validate password match
        if (password !== cpassword) {
            setError("Passwords do not match!");
            props.showalert("Passwords do not match!", "danger");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`http://localhost:5000/api/auth/createuser`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                }),
            });
            const json = await response.json();

            if (response.ok && json.authToken) {
                // Save the auth token and redirect
                localStorage.setItem('token', json.authToken);
                props.showalert("Account created successfully!", "success");
                navigate('/');
            } else {
                // Handle errors from the server
                if (json.error) {
                    setError(json.error);
                } else if (json.errors && json.errors.length > 0) {
                    setError(json.errors[0].msg);
                } else {
                    setError("Failed to create account. Please try again.");
                    props.showalert("Failed to create account", "danger");
                }
            }
        } catch (error) {
            console.error("Signup error:", error);
            setError("Failed to connect to server. Please try again later.");
            props.showalert("Failed to connect to server", "danger");
        } finally {
            setLoading(false);
        }
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    }

    return (
        <div className="mt-3">
            <h2>Create an account to use iNoteBook</h2>
            {error && <div className="alert alert-danger" role="alert">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={credentials.name}
                        onChange={onChange}
                        placeholder="Enter your name"
                        required
                        minLength={3}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={credentials.email}
                        onChange={onChange}
                        placeholder="Enter email"
                        required
                    />
                    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name='password'
                        value={credentials.password}
                        onChange={onChange}
                        placeholder="Password"
                        required
                        minLength={5}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="cpassword" className="form-label">Confirm Password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="cpassword"
                        name='cpassword'
                        value={credentials.cpassword}
                        onChange={onChange}
                        placeholder="Confirm Password"
                        required
                        minLength={5}
                    />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Creating Account..." : "Submit"}
                </button>
            </form>
        </div>
    )
}

export default Signup

import { useState } from "react";
import api from "../services/api";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const response = await api.post("/auth/login", {
            email: email,
            password: password
        });

        console.log("Login Response:", response.data);

    } catch (error) {
        console.log("Login Error:", error);
    }
};

    return (
        <div className="container mt-5">
            <h2>Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="btn btn-primary" type="submit">
                    Login
                </button>

            </form>
        </div>
    );
}

export default Login;
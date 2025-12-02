import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import bcrypt from "bcryptjs";

const Register = () => {
    const navigate = useNavigate();


    const [email, setEmail] = useState(false)
    const [data, setData] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        password: "",
    });

    const [users, setUsers] = useState(
        localStorage.getItem("userData")
            ? JSON.parse(localStorage.getItem("userData"))
            : []
    );

    function handleChange(e) {
        const { name, value } = e.target;
        setData({ ...data, [name]: value });
    }

    function emailCheck() {
        const exists = users.some((e) => e.email === data.email);
        setEmail(exists)

    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (emailCheck()) {
            alert("email already exists")
            return
        }

        // Hash password using bcryptjs
        const hashedPassword = await bcrypt.hash(data.password, 10);

        // Create new user object with hashed password
        const newUser = {
            ...data,
            password: hashedPassword,
        };

        //  Save to state
        setUsers([...users, newUser]);
        setData({
            name: "",
            username: "",
            email: "",
            phone: "",
            password: "",
        });

        navigate("/login");
    }

    useEffect(() => {
        localStorage.setItem("userData", JSON.stringify(users));
    }, [users]);

    return (
        <>
            <h2>Register Page</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Name"
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={data.username}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={data.email}
                    onChange={handleChange}
                    onBlur={emailCheck}
                    required
                />
                <br /><br />
                {
                    email && (
                        <span style={{ color: "red" }}>This email already exists</span>
                    )
                }
                <br />
                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    value={data.phone}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={data.password}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <button type="submit">Register</button>
                <br /><br />

                <p>
                    <Link to="/login">Already have an account? Login</Link>
                </p>
            </form>
        </>
    );
};

export default Register;

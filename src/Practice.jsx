// import React, { useState } from "react";

// export default function Practice() {
//     const [name, setName] = useState("");

//     return (
//         <div>
//             <input
//                 type="text"
//                 placeholder="Enter your name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//             />
//             <p>Hello, {name}!</p>
//         </div>
//     );
// }




import React, { useEffect, useState } from "react";

function Practice() {
  const [usersData, setUsersData] = useState([]);

  useEffect(() => {
    getUserData();
  }, []);

  async function getUserData() {
    const url = "https://dummyjson.com/users";
    let response = await fetch(url);
    response = await response.json();
    setUsersData(response.users);
  }

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        padding: "20px",
        background: "#f4f7fb",
        minHeight: "100vh",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          marginBottom: "30px",
          color: "#333",
          textTransform: "uppercase",
          letterSpacing: "2px",
        }}
      >
        User Profiles
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {usersData &&
          usersData.map((user, index) => (
            <div
              key={index}
              style={{
                background: "white",
                borderRadius: "15px",
                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
                padding: "20px",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(0,0,0,0.2)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 4px 15px rgba(0,0,0,0.1)")
              }
            >
              <img
                src={user.image}
                alt={user.firstName}
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: "15px",
                  border: "3px solid #0077ff",
                }}
              />
              <h2
                style={{
                  margin: "10px 0",
                  fontSize: "1.4rem",
                  color: "#222",
                }}
              >
                {user.firstName} {user.lastName}
              </h2>
              <p style={{ fontSize: "0.95rem", color: "#555" }}>
                <b>Age:</b> {user.age}
              </p>
              <p style={{ fontSize: "0.95rem", color: "#555" }}>
                <b>Gender:</b> {user.gender}
              </p>np
              <p style={{ fontSize: "0.95rem", color: "#555" }}>
                <b>Email:</b> {user.email}
              </p>
              <p style={{ fontSize: "0.95rem", color: "#555" }}>
                <b>Phone:</b> {user.phone}
              </p>
              <p style={{ fontSize: "0.95rem", color: "#555" }}>
                <b>Username:</b> {user.username}
              </p>
              <p style={{ fontSize: "0.95rem", color: "#555" }}>
                <b>Password:</b> {user.password}
              </p>
              <p style={{ fontSize: "0.95rem", color: "#555" }}>
                <b>DOB:</b> {user.birthDate}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Practice;





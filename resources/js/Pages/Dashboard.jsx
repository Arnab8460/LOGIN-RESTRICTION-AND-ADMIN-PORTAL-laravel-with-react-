
import React from "react";

export default function Dashboard() {
    const styles = {
        container: {
            minHeight: "100vh",
            background: "linear-gradient(135deg, #4e54c8, #8f94fb)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#333",
            fontFamily: "'Poppins', sans-serif",
        },
        card: {
            background: "#fff",
            padding: "40px 60px",
            borderRadius: "16px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            textAlign: "center",
            maxWidth: "500px",
            width: "90%",
            animation: "fadeIn 0.8s ease-in-out",
        },
        heading: {
            fontSize: "2rem",
            fontWeight: "600",
            color: "#4e54c8",
            marginBottom: "10px",
        },
        text: {
            fontSize: "1.1rem",
            color: "#555",
            marginBottom: "30px",
        },
        button: {
            background: "linear-gradient(90deg, #4e54c8, #8f94fb)",
            color: "#fff",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1rem",
            transition: "all 0.3s ease",
        },
        buttonHover: {
            transform: "translateY(-2px)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        },
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.heading}>🎉 Welcome to Your Dashboard</h1>
                <p style={styles.text}>You are successfully logged in.</p>
                {/* <button
                    style={styles.button}
                    onMouseEnter={(e) =>
                        Object.assign(e.target.style, styles.buttonHover)
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.target.style, { transform: "none", boxShadow: "none" })
                    }
                    onClick={() => (window.location.href = "/logout")}
                >
                    Logout
                </button> */}
            </div>
        </div>
    );
}


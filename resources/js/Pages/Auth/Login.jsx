import React, { useState } from "react";
import axios from "axios";
await axios.get("/sanctum/csrf-cookie");
export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [conflict, setConflict] = useState(false);
    const [loading, setLoading] = useState(false);

    // const submit = async (e) => {
    //     e.preventDefault();
    //     setError(null);
    //     setLoading(true);

    //     try {
    //         // await axios.post("/login", { email, password });
    //         // window.location.href = "/dashboard";
    //         const res = await axios.post("/login", { email, password });
    //         window.location.href = res.data.redirect; // redirect based on role
    //     } catch (err) {
    //         setLoading(false);
    //         if (err.response && err.response.status === 409) {
    //             setConflict(true);
    //         } else if (err.response && err.response.data?.message) {
    //             setError(err.response.data.message);
    //         } else {
    //             setError("Something went wrong.");
    //         }
    //     }
    // };
    const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
        // ✅ Get CSRF cookie first
        await axios.get("/sanctum/csrf-cookie");

        const res = await axios.post("/login", { email, password });
        window.location.href = res.data.redirect; // redirect based on role
    } catch (err) {
        setLoading(false);
        if (err.response && err.response.status === 409) {
            setConflict(true);
        } else if (err.response && err.response.data?.message) {
            setError(err.response.data.message);
        } else {
            setError("Something went wrong.");
        }
    }
};
    const forceLogin = async () => {
        setLoading(true);
        try {
            const res = await axios.post("/login", { email, password, force: true }); // ✅ res declare kora
            window.location.href = res.data.redirect; // ✅ backend redirect follow
        } catch (err) {
            setError("Failed to force login.");
        } finally {
            setLoading(false);
        }
    };

    // 🎨 Style objects
    const styles = {
        container: {
            minHeight: "100vh",
            background: "linear-gradient(135deg, #4e54c8, #8f94fb)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Poppins', sans-serif",
        },
        card: {
            background: "#fff",
            padding: "40px 35px",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            width: "100%",
            maxWidth: "400px",
            textAlign: "center",
        },
        heading: {
            marginBottom: "25px",
            color: "#4e54c8",
            fontWeight: "600",
            fontSize: "1.8rem",
        },
        inputGroup: {
            marginBottom: "20px",
            textAlign: "left",
        },
        label: {
            display: "block",
            marginBottom: "6px",
            color: "#555",
            fontWeight: "500",
        },
        input: {
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            transition: "border 0.3s ease",
        },
        button: {
            width: "100%",
            background: "linear-gradient(90deg, #4e54c8, #8f94fb)",
            border: "none",
            color: "#fff",
            padding: "12px",
            borderRadius: "8px",
            fontSize: "1rem",
            fontWeight: "500",
            cursor: "pointer",
            transition: "0.3s",
        },
        buttonHover: {
            opacity: "0.9",
            transform: "translateY(-2px)",
        },
        error: {
            color: "red",
            marginTop: "10px",
            fontSize: "0.9rem",
        },
        conflictBox: {
            marginTop: "20px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "15px",
            background: "#f9f9f9",
        },
        conflictButton: {
            background: "#4e54c8",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            marginRight: "10px",
            cursor: "pointer",
        },
        cancelButton: {
            background: "#ccc",
            color: "#333",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: "pointer",
        },
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.heading}>🔐 User Login</h2>
                <form onSubmit={submit}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={styles.input}
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={styles.input}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={styles.button}
                        onMouseEnter={(e) =>
                            Object.assign(e.target.style, styles.buttonHover)
                        }
                        onMouseLeave={(e) =>
                            Object.assign(e.target.style, {
                                opacity: "1",
                                transform: "none",
                            })
                        }
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                {error && <p style={styles.error}>{error}</p>}

                {conflict && (
                    <div style={styles.conflictBox}>
                        <p>
                            ⚠️ You are already logged in on another device.
                            <br />
                            Do you want to log out that session and continue here?
                        </p>
                        <button
                            onClick={forceLogin}
                            disabled={loading}
                            style={styles.conflictButton}
                        >
                            Log out previous & continue
                        </button>
                        <button
                            onClick={() => setConflict(false)}
                            style={styles.cancelButton}
                        >
                            Cancel
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}


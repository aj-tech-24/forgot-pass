"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Ensure session exists after clicking the recovery link
  useEffect(() => {
    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error || !data.session) {
        setMessage("Invalid or expired recovery link.");
      }
    };

    checkSession();
  }, []);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("✅ Password updated successfully. You may now log in.");
    }
  };
  return (
    <div style={styles.container}>
      <form onSubmit={handleReset} style={styles.card}>
        <div style={styles.iconContainer}>
          🔐
        </div>
        <h1 style={styles.title}>Reset Password</h1>
        <p style={styles.subtitle}>
          Please enter your new password below
        </p>

        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          style={styles.input}
        />

        <button 
          disabled={loading} 
          style={{
            ...styles.button,
            ...(loading ? styles.buttonDisabled : {})
          }}
        >
          {loading ? "Updating..." : "Update Password"}
        </button>

        {message && (
          <p style={{
            ...styles.message,
            ...(message.includes("✅") ? styles.messageSuccess : styles.messageError)
          }}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(0, 0, 0, 0.5)",
    paddingLeft: "20px",
    paddingRight: "20px",
  },
  card: {
    background: "#fff",
    borderRadius: "20px",
    padding: "30px",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.25)",
    textAlign: "center",
  },
  iconContainer: {
    marginBottom: "20px",
    fontSize: "48px",
    display: "flex",
    justifyContent: "center",
  },
  title: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#666",
    textAlign: "center",
    lineHeight: "22px",
    marginBottom: "25px",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    marginBottom: "16px",
    borderRadius: "25px",
    border: "1px solid #e0e0e0",
    fontSize: "16px",
    outline: "none",
    transition: "border-color 0.2s ease",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "12px 30px",
    background: "#34C759",
    color: "#fff",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    transition: "background-color 0.2s ease",
    minHeight: "48px",
  },
  buttonDisabled: {
    background: "#a0a0a0",
    cursor: "not-allowed",
  },
  message: {
    marginTop: "20px",
    textAlign: "center",
    fontSize: "14px",
    padding: "10px",
    borderRadius: "8px",
  },
  messageSuccess: {
    color: "#34C759",
    backgroundColor: "#f0f9f0",
  },
  messageError: {
    color: "#ff3b30",
    backgroundColor: "#fff0f0",
  },
};

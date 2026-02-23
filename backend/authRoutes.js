import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import supabase from "./supabaseClient.js";

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "medexplain_super_secret_key_2026";

// ── POST /auth/signup ─────────────────────────────────────────────────────────

router.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // ── Validation ────────────────────────────────────────────────────────
        if (!name || !email || !password) {
            return res.status(400).json({ error: "All fields are required." });
        }
        if (password.length < 6) {
            return res.status(400).json({ error: "Password must be at least 6 characters." });
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: "Invalid email address." });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // ── Check for existing user ───────────────────────────────────────────
        const { data: existingUsers, error: lookupError } = await supabase
            .from("users")
            .select("id")
            .eq("email", normalizedEmail)
            .limit(1);

        if (lookupError) {
            console.error("Supabase lookup error:", lookupError);
            return res.status(500).json({ error: "Database error. Please try again." });
        }

        if (existingUsers && existingUsers.length > 0) {
            return res.status(409).json({ error: "An account with this email already exists." });
        }

        // ── Hash password & insert ────────────────────────────────────────────
        const passwordHash = await bcrypt.hash(password, 12);

        const { data: newUser, error: insertError } = await supabase
            .from("users")
            .insert([
                {
                    name: name.trim(),
                    email: normalizedEmail,
                    password_hash: passwordHash,
                },
            ])
            .select("id, name, email, created_at")
            .single();

        if (insertError) {
            console.error("Supabase insert error:", insertError);
            return res.status(500).json({ error: "Could not create account. Please try again." });
        }

        // ── Issue JWT ─────────────────────────────────────────────────────────
        const token = jwt.sign(
            { id: newUser.id, email: newUser.email, name: newUser.name },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        console.log(`✅ New user signed up: ${newUser.email}`);

        return res.status(201).json({
            message: "Account created successfully.",
            token,
            user: { id: newUser.id, name: newUser.name, email: newUser.email },
        });
    } catch (err) {
        console.error("Signup error:", err);
        return res.status(500).json({ error: "Server error. Please try again." });
    }
});

// ── POST /auth/login ──────────────────────────────────────────────────────────

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // ── Validation ────────────────────────────────────────────────────────
        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required." });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // ── Fetch user from Supabase ──────────────────────────────────────────
        const { data: users, error: lookupError } = await supabase
            .from("users")
            .select("id, name, email, password_hash")
            .eq("email", normalizedEmail)
            .limit(1);

        if (lookupError) {
            console.error("Supabase lookup error:", lookupError);
            return res.status(500).json({ error: "Database error. Please try again." });
        }

        if (!users || users.length === 0) {
            // Use a generic message to avoid user enumeration
            return res.status(401).json({ error: "Invalid email or password." });
        }

        const user = users[0];

        // ── Verify password ───────────────────────────────────────────────────
        const passwordMatch = await bcrypt.compare(password, user.password_hash);
        if (!passwordMatch) {
            return res.status(401).json({ error: "Invalid email or password." });
        }

        // ── Issue JWT ─────────────────────────────────────────────────────────
        const token = jwt.sign(
            { id: user.id, email: user.email, name: user.name },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        console.log(`✅ User logged in: ${user.email}`);

        return res.json({
            message: "Login successful.",
            token,
            user: { id: user.id, name: user.name, email: user.email },
        });
    } catch (err) {
        console.error("Login error:", err);
        return res.status(500).json({ error: "Server error. Please try again." });
    }
});

export default router;

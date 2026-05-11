const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
// MongoDB Connection
mongoose
    .connect("mongodb+srv://piobennycris0902_db_user:nIKFPozC7WnEBSZF@testing.w9bgexw.mongodb.net/apptech?retryWrites=true&w=majority")
    .then(() => console.log("MongoDB Connected"))
    .catch(console.error);
// Schema + Model
const userSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    password: String,
});
const User = mongoose.model("registration", userSchema, "registration");
// Routes (clean version)
app.post("/register", async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.json({ message: "User registered successfully", user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
    });
// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
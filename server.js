const express = require('express');
const validateRegistration = require('./middleware/validate');
const app = express();

app.use(express.json()); // 2.1: JSON parsing

// 2.2: API Route
app.post('/register', validateRegistration, (req, res) => {
    res.status(200).json({ success: true, message: "User registered successfully!" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
const validateRegistration = (req, res, next) => {
    const { name, email, password } = req.body;

    // 3.1 & 3.2 & 3.3: Logic
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: "All fields are required" });
    }
    if (!emailRegex.test(email)) {
        return res.status(400).json({ success: false, message: "Invalid email format" });
    }
    if (password.length < 8) {
        return res.status(400).json({ success: false, message: "Password must be at least 8 characters long" });
    }

    next(); // Move to controller if valid
};

module.exports = validateRegistration;
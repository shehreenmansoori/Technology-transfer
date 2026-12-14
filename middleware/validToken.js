const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const validateToken = asyncHandler(async (req, res, next) => {

    console.log("Middleware reached");

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        res.status(401);
        throw new Error("Authorization token is missing");
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET
        );

        console.log("Token verified successfully");

        req.user = decoded.user;

        next();

    } catch (err) {
        res.status(401);
        throw new Error("Invalid or expired token");
    }
});

module.exports = { validateToken };
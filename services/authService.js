import jwt from "jsonwebtoken";

function generateToken(userId) {
    return jwt.sign({}, process.env.JWT_SECRET, {
        expiresIn: "1h",
        subject: userId,
    });
}

export { generateToken };

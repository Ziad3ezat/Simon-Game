import jwt from "jsonwebtoken";

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
    return res.status(401).json({
        error: "Authentication required."
    });
}

const token = authHeader.split(" ")[1];

if (!token) {
    return res.status(401).json({
        error: "Authentication required."
    });
}

try {

    const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
    );
    req.user = {userId: decoded.sub};
    next();


} catch (error) {

    return res.status(401).json({
        error: "Invalid or expired token."
    });

}

}

export {
    authenticateToken
};
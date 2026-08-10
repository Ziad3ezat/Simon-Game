function validateScore(req, res, next) {
    const { level } = req.body;

    if (level === undefined) {
        return res.status(400).json({
            error: "Level is required.",
        });
    }

    if (!Number.isInteger(level) || level < 1) {
        return res.status(400).json({
            error: "Level must be a positive integer.",
        });
    }

    if (level > 1000) {
        return res.status(400).json({
            error: "Level is too high.",
        });
    }

    next();
}

function validateRegistration(req, res, next) {
    const { email, password } = req.body;

    if (!email) {
        return res.status(400).json({
            error: "Email is required.",
        });
    }

    if (!password) {
        return res.status(400).json({
            error: "Password is required.",
        });
    }

    if (typeof email !== "string") {
        return res.status(400).json({
            error: "Email must be a string.",
        });
    }

    if (typeof password !== "string") {
        return res.status(400).json({
            error: "Password must be a string.",
        });
    }

    if (password.length < 6) {
        return res.status(400).json({
            error: "Password must be at least 6 characters.",
        });
    }

    next();
}

function validateLogin(req, res, next) {
    const { email, password } = req.body;

    if (!email) {
        return res.status(400).json({
            error: "Email is required.",
        });
    }

    if (!password) {
        return res.status(400).json({
            error: "Password is required.",
        });
    }

    if (typeof email !== "string") {
        return res.status(400).json({
            error: "Email must be a string.",
        });
    }

    if (typeof password !== "string") {
        return res.status(400).json({
            error: "Password must be a string.",
        });
    }

    next();
}
export { validateScore, validateRegistration, validateLogin };

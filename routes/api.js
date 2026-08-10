import express from "express";
import {
    authenticateUser,
    createUser,
    findUserByEmail,
    findUserById,
    updateHighestLevel,
} from "../services/userService.js";
import fs from "node:fs";
import { generateToken } from "../services/authService.js";
import { authenticateToken } from "../middleware/authMiddleware.js";
import {
    validateScore,
    validateRegistration,
    validateLogin,
} from "../middleware/validationMiddleware.js";

const router = express.Router();

router.get("/hello", (req, res) => {
    const name = req.query.name;

    if (!name) {
        return res.status(400).json({
            error: "Please provide a name.",
        });
    }

    res.json({
        message: `Hello, ${name}!`,
    });
});

router.get("/game", (req, res) => {
    res.json({
        game: "simon",
        creator: "Ziad",
        version: "1.0",
    });
});


/**
  * @swagger
  * /api/register:
  *   post:
  *     summary: Register a new user
  *     description: Creates a new user account and returns a JWT token.
  *     tags:
  *       - Authentication
  *     requestBody:
  *       required: true
  *       content:
  *         application/json:
  *           schema:
  *             $ref: '#/components/schemas/RegisterRequest'
  *     responses:
  *       201:
  *         description: Account created successfully.
  *         content:
  *           application/json:
  *             schema:
  *               type: object
  *               properties:
  *                 message:
  *                   type: string
  *                   example: Account created successfully.
  *                 token:
  *                   type: string
  *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  *                 user:
  *                   $ref: '#/components/schemas/User'
  *       400:
  *         description: Invalid registration data.
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/ErrorResponse'
  *       409:
  *         description: An account with this email already exists.
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/ErrorResponse'
  */
router.post("/register", validateRegistration, async (req, res) => {
    const { email, password } = req.body;

    const user = await createUser(email, password);

    if (!user) {
        return res.status(409).json({
            error: "An account with this email already exists.",
        });
    }

    const token = generateToken(user.id);

    return res.status(201).json({
        message: "Account created successfully.",
        user: {
            id: user.id,
            token,
            email: user.email,
            highestLevel: user.highestLevel,
        },
    });
});


/**
  * @swagger
  * /api/login:
  *   post:
  *     summary: Log in a user
  *     description: Authenticates a user and returns a JWT token.
  *     tags:
  *       - Authentication
  *     requestBody:
  *       required: true
  *       content:
  *         application/json:
  *           schema:
  *             $ref: '#/components/schemas/LoginRequest'
  *     responses:
  *       200:
  *         description: Login successful.
  *         content:
  *           application/json:
  *             schema:
  *               type: object
  *               properties:
  *                 message:
  *                   type: string
  *                   example: Login successful.
  *                 token:
  *                   type: string
  *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  *                 user:
  *                   $ref: '#/components/schemas/User'
  *       400:
  *         description: Invalid login data.
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/ErrorResponse'
  *       401:
  *         description: Invalid email or password.
  *         content:
  *           application/json:
  *             schema:
  *               $ref: '#/components/schemas/ErrorResponse'
  */
router.post("/login", validateLogin, async (req, res) => {
    const { email, password } = req.body;

    const user = await authenticateUser(email, password);

    if (!user) {
        return res.status(401).json({
            error: "Invalid email or password.",
        });
    }

    const token = generateToken(user.id);

    return res.json({
        message: "Login successful.",
        token,
    });
});


/**
 * @swagger
 * /api/profile:
 *   get:
 *     summary: Get the current user's profile
 *     description: Returns the profile information of the authenticated user.
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Missing or invalid authentication token.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: User not found.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/profile", authenticateToken, (req, res) => {
    const user = findUserById(req.user.userId);

    if (!user) {
        return res.status(404).json({
            error: "User not found.",
        });
    }

    return res.json({
        email: user.email,
        highestLevel: user.highestLevel,
    });
});


/**
 * @swagger
 * /api/score:
 *   put:
 *     summary: Update the user's highest score
 *     description: Updates the authenticated user's highest score if the submitted level is greater than the current highest score.
 *     tags:
 *       - Score
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ScoreRequest'
 *     responses:
 *       200:
 *         description: Score processed successfully.
 *       400:
 *         description: Invalid level value.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Missing or invalid authentication token.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: User not found.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put("/score", authenticateToken, validateScore, (req, res) => {
    const { level } = req.body;

    const result = updateHighestLevel(req.user.userId, level);

    if (!result) {
        return res.status(404).json({
            error: "User not found.",
        });
    }

    return res.json({
        message: result.isNewRecord
            ? "New highest level!"
            : "Highest level unchanged.",
        highestLevel: result.user.highestLevel,
    });
});

export default router;

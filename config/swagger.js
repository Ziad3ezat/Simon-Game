import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "Simon Game API",
            version: "1.0.0",
            description:
                "REST API for the Simon Game application. Provides user registration, authentication, profile management, and score tracking.",
            contact: {
                name: "Ziad",
            },
        },

        servers: [
            {
                url: "http://localhost:3000",
            },
        ],

        tags: [
            {
                name: "Authentication",
                description: "User registration and authentication operations.",
            },
            {
                name: "User",
                description: "Operations related to the authenticated user.",
            },
            {
                name: "Score",
                description:
                    "Operations related to user scores and highest levels.",
            },
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },

            schemas: {
                User: {
                    type: "object",
                    properties: {
                        id: {
                            type: "string",
                            description: "Unique identifier of the user.",
                            example: "USR-001",
                        },
                        email: {
                            type: "string",
                            format: "email",
                            description: "Email address of the user.",
                            example: "test@gmail.com",
                        },
                        highestLevel: {
                            type: "integer",
                            description:
                                "The highest level reached by the user.",
                            example: 15,
                        },
                    },
                },

                RegisterRequest: {
                    type: "object",
                    required: ["email", "password"],
                    properties: {
                        email: {
                            type: "string",
                            format: "email",
                            example: "test@gmail.com",
                        },
                        password: {
                            type: "string",
                            format: "password",
                            example: "123456",
                        },
                    },
                },

                LoginRequest: {
                    type: "object",
                    required: ["email", "password"],
                    properties: {
                        email: {
                            type: "string",
                            format: "email",
                            example: "test@gmail.com",
                        },
                        password: {
                            type: "string",
                            format: "password",
                            example: "123456",
                        },
                    },
                },

                ScoreRequest: {
                    type: "object",
                    required: ["level"],
                    properties: {
                        level: {
                            type: "integer",
                            minimum: 1,
                            description: "The level reached by the user.",
                            example: 15,
                        },
                    },
                },

                ErrorResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            description: "Description of the error.",
                            example: "Invalid email or password.",
                        },
                    },
                },
            },
        },
    },

    apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;

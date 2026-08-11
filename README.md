# Simon Game

A simple web-based **Simon Memory Game** built with Node.js and Express.

The game starts directly from the main page and challenges the player to remember an increasingly longer sequence of colors. Each successful round increases the level, while losing resets the game back to level 1.

## Features

* 🎮 Classic Simon memory gameplay
* 📈 Progressive levels and highest-score tracking
* 👤 User registration and login
* 🔐 Authentication and authorization using JWT tokens
* 🏆 Persistent highest level for registered users
* 👤 Guest mode — play without creating an account
* 🔑 Login and logout functionality
* 📊 User information and highest score displayed on the main page
* 🌐 RESTful API for user and score management
* 📚 Interactive Swagger API documentation
* 🐳 Docker support
* 💾 File-based user data storage

## Technologies

* **Node.js**
* **Express.js**
* **EJS**
* **JavaScript**
* **HTML5**
* **CSS3**
* **JWT**
* **Swagger / OpenAPI**
* **Docker**

## API

The project provides APIs for:

* User registration
* User login
* Retrieving the authenticated user's profile
* Updating the user's highest level

The protected APIs use JWT-based authentication.

### Swagger API Documentation

The project includes an interactive Swagger UI where you can view and test all available APIs.

After starting the application, open:

```text
http://localhost:3000/api-docs
```

From Swagger UI, you can:

* View all available endpoints
* View request and response formats
* Test registration and login
* Authenticate using a JWT token
* Test protected endpoints
* Test score updates

## Test Accounts

Two test accounts are already available so you can try the game without registering a new account.

| Email             | Password |
| ----------------- | -------- |
| `test1@gmail.com` | `123456` |
| `test2@gmail.com` | `123456` |

You can use either account to log in and test the authentication and highest-score functionality.

You can also play the game as a **guest** without logging in.

## Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/Ziad3ezat/Simon-Game.git
cd simon-game
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the application

```bash
node index.js
```

The game will be available at:

```text
http://localhost:3000
```

The Swagger API documentation will be available at:

```text
http://localhost:3000/api-docs
```

## Docker

**Image Name:** `ziadezzat0/simon-game`

**Docker Hub Repository:** [Docker Hub Repository](https://hub.docker.com/r/ziadezzat0/simon-game)

### Run with Docker

```bash
docker run -p 3000:3000 simon-game
```

Then open:

```text
http://localhost:3000
```

Swagger:

```text
http://localhost:3000/api-docs
```

### Port Mapping

The application listens on port `3000` inside the container.

The following command:

```bash
docker run -p 3000:3000 simon-game
```

maps:

```text
Your Computer:3000
        ↓
Container:3000
```

If you want to use a different port on your computer, only the **first port** needs to change.

For example:

```bash
docker run -p 8080:3000 simon-game
```

The application will then be accessible at:

```text
http://localhost:8080
```

while the application itself continues to run on port `3000` inside the container.

## Project Structure

```text
simon-game/
│
├── config/
│   └── swagger.js
│
├── public/
│   ├── scripts/
│   │   └── script.js
│   └── styles/
│       └── main.css
│
├── routes/
│   └── api.js
│
├── sounds/
│   ├── blue.mp3
│   ├── green.mp3
│   ├── red.mp3
│   ├── wrong.mp3
│   └── yellow.mp3
│
├── views/
│   └── index.ejs
│
├── Dockerfile
├── index.js
├── package.json
└── package-lock.json
```

## How the Game Works

The player starts the game by pressing a key and must repeat the generated sequence correctly.

With every successful round:

```text
Level 1 → Level 2 → Level 3 → ...
```

If the player makes a mistake, the current game ends and the level resets.

For logged-in users, the highest level achieved is saved and displayed on the main page.

## License

This project was created as a learning and development project.

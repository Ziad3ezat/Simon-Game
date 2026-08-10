import fs from "node:fs";
import bcrypt from "bcrypt";
import { randomUUID } from "crypto";

function getUsers() {
    const data = fs.readFileSync("./data/users.json", "utf8");

    return JSON.parse(data);
}

function saveUsers(users) {
    fs.writeFileSync("./data/users.json", JSON.stringify(users, null, 2));
}

function findUserByEmail(email) {
    const users = getUsers();

    return users.find((user) => user.email === email);
}

function findUserById(id) {
    const users = getUsers();

    return users.find((user) => user.id === id);
}

async function createUser(email, password) {
    const users = getUsers();
    const userExists = users.some((user) => user.email === email);

    if (userExists) {
        return null;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
        id: randomUUID(),
        email,
        password: hashedPassword,
        highestLevel: 0,
    };

    users.push(newUser);

    saveUsers(users);

    return newUser;
}

async function authenticateUser(email, password) {
    const user = findUserByEmail(email);

    if (!user) {
        return false;
    }

    const passwordCorrect = await bcrypt.compare(password, user.password);

    if (!passwordCorrect) {
        return null;
    }

    return user;
}

function updateHighestLevel(id, level) {
    const users = getUsers();

    const user = users.find((user) => user.id === id);

    if (!user) {
        return null;
    }

    if (level <= user.highestLevel) {
        return {
            user,
            isNewRecord: false,
        };
    }

    user.highestLevel = level;

    saveUsers(users);

    return {
        user,
        isNewRecord: true,
    };
}

export {
    getUsers,
    saveUsers,
    findUserByEmail,
    findUserById,
    createUser,
    authenticateUser,
    updateHighestLevel,
};

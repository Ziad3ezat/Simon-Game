const loginForm = document.getElementById("login-form");

const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");

const loginError = document.getElementById("login-error");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = loginEmail.value;
    const password = loginPassword.value;

    const response = await fetch("/api/login", {
        method: "POST",

        headers: {
            "Content-Type": "application/json",
        },

        body: JSON.stringify({
            email,
            password,
        }),
    });
    const data = await response.json();

    if (response.ok) {
        localStorage.setItem("token", data.token);

        window.location.href = "/";
    } else {
        loginError.textContent = data.error;
    }
});

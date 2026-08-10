const registerForm = document.getElementById("register-form");

const registerEmail = document.getElementById("register-email");
const registerPassword = document.getElementById("register-password");

const registerError = document.getElementById("register-error");

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = registerEmail.value;
    const password = registerPassword.value;

    const response = await fetch("/api/register", {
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
        localStorage.setItem("token", data.user.token);

        window.location.href = "/";
    } else {
        registerError.textContent = data.error;
    }
});

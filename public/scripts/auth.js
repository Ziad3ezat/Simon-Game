const authLoading = document.getElementById("auth-loading");

const guestActions = document.getElementById("guest-actions");

const userInfo = document.getElementById("user-info");

const userEmail = document.getElementById("user-email");

const userHighestLevel = document.getElementById("user-highest-level");

const logoutButton = document.getElementById("logout-button");

async function loadUserProfile() {
    const token = localStorage.getItem("token");

    if (!token) {
        authLoading.classList.add("hidden");

        guestActions.classList.remove("hidden");

        return;
    }

    try {
        const response = await fetch("/api/profile", {
            method: "GET",

            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await response.json();

        if (response.ok) {
            userEmail.textContent = data.email;

            userHighestLevel.textContent = `Highest Level: ${data.highestLevel}`;

            authLoading.classList.add("hidden");

            guestActions.classList.add("hidden");

            userInfo.classList.remove("hidden");
        } else {
            localStorage.removeItem("token");

            authLoading.classList.add("hidden");

            guestActions.classList.remove("hidden");
        }
    } catch (error) {
        console.error("Authentication error:", error);

        authLoading.classList.add("hidden");

        guestActions.classList.remove("hidden");
    }
}

logoutButton.addEventListener("click", () => {
    localStorage.removeItem("token");

    window.location.href = "/";
});

loadUserProfile();

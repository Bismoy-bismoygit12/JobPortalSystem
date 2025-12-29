document.addEventListener("DOMContentLoaded", () => {

    // ---------- Student Login ----------
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async function (e) {
            e.preventDefault();

            const email = document.getElementById("emailLogin").value;
            const password = document.getElementById("passwordLogin").value;

            try {
                const response = await fetch("http://127.0.0.1:5000/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();

                if (response.ok) {
                    // Save student data to localStorage
                    localStorage.setItem("studentData", JSON.stringify(data));

                    alert("Login successful! Welcome " + data.name);
                    window.location.href = "student-dashboard.html";
                } else {
                    alert(data.message || "Login failed. Please try again.");
                }
            } catch (err) {
                alert("Could not connect to server. Make sure Flask is running.");
                console.error(err);
            }
        });
    }

    // ---------- Student Registration ----------
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", async function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("emailReg").value;
            const password = document.getElementById("passwordReg").value;
            const department = document.getElementById("department").value;
            const phone = document.getElementById("phone").value;
            const address = document.getElementById("address").value;

            try {
                const response = await fetch("http://127.0.0.1:5000/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, password, department, phone, address })
                });

                const data = await response.json();

                if (response.ok) {
                    alert(data.message);
                    registerForm.reset();
                } else {
                    alert(data.error || "Registration failed.");
                }
            } catch (err) {
                alert("Could not connect to server. Make sure Flask is running.");
                console.error(err);
            }
        });
    }

});

document.addEventListener("DOMContentLoaded", () => {

    // ---------- Check if student is logged in ----------
    const studentData = JSON.parse(localStorage.getItem("studentData"));
    if (!studentData) {
        alert("Please log in first!");
        window.location.href = "index.html";
        return;
    }

    const mainContent = document.getElementById("mainContent");

    // ---------- Render General Info ----------
    function renderGeneralInfo() {
        mainContent.innerHTML = `
            <h1>General Info</h1>
            <form id="generalInfoForm">
                <label>Name:</label><br>
                <input type="text" id="name" value="${studentData.name}" readonly><br><br>
                <label>Email:</label><br>
                <input type="email" id="email" value="${studentData.email}" readonly><br><br>
                <label>Department:</label><br>
                <input type="text" id="department" value="${studentData.department || ''}" readonly><br><br>
                <label>Phone:</label><br>
                <input type="text" id="phone" value="${studentData.phone || ''}" readonly><br><br>
                <label>Address:</label><br>
                <input type="text" id="address" value="${studentData.address || ''}" readonly><br><br>
            </form>
        `;
    }

    // ---------- Render Education ----------
    function renderEducation() {
        mainContent.innerHTML = `
            <h1>Education</h1>
            <form id="educationForm">
                <label>Degree:</label><br>
                <input type="text" id="degree" required><br><br>
                <label>Institute:</label><br>
                <input type="text" id="institute" required><br><br>
                <label>Passing Year:</label><br>
                <input type="text" id="passingYear" required><br><br>
                <label>Result:</label><br>
                <input type="text" id="result" required><br><br>
                <button type="submit">Add Education</button>
            </form>
            <div id="eduMessage"></div>
        `;

        document.getElementById("educationForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const data = {
                student_id: studentData.student_id,
                degree: document.getElementById("degree").value,
                institute: document.getElementById("institute").value,
                passing_year: document.getElementById("passingYear").value,
                result: document.getElementById("result").value
            };
            try {
                const res = await fetch("http://127.0.0.1:5000/add-education", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data)
                });
                const result = await res.json();
                document.getElementById("eduMessage").innerText = result.message || result.error;
            } catch (err) {
                document.getElementById("eduMessage").innerText = "Error connecting to server.";
                console.error(err);
            }
        });
    }

    // ---------- Render Experience ----------
    function renderExperience() {
        mainContent.innerHTML = `
            <h1>Experience</h1>
            <form id="experienceForm">
                <label>Company:</label><br>
                <input type="text" id="company" required><br><br>
                <label>Position:</label><br>
                <input type="text" id="position" required><br><br>
                <label>Duration:</label><br>
                <input type="text" id="duration" required><br><br>
                <label>Description:</label><br>
                <input type="text" id="description" required><br><br>
                <button type="submit">Add Experience</button>
            </form>
            <div id="expMessage"></div>
        `;

        document.getElementById("experienceForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const data = {
                student_id: studentData.student_id,
                company: document.getElementById("company").value,
                position: document.getElementById("position").value,
                duration: document.getElementById("duration").value,
                description: document.getElementById("description").value
            };
            try {
                const res = await fetch("http://127.0.0.1:5000/add-experience", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data)
                });
                const result = await res.json();
                document.getElementById("expMessage").innerText = result.message || result.error;
            } catch (err) {
                document.getElementById("expMessage").innerText = "Error connecting to server.";
                console.error(err);
            }
        });
    }

    // ---------- Render Skills ----------
    function renderSkills() {
        mainContent.innerHTML = `
            <h1>Skills</h1>
            <form id="skillsForm">
                <label>Enter Skills (comma separated):</label><br>
                <input type="text" id="skills" required><br><br>
                <button type="submit">Add Skills</button>
            </form>
            <div id="skillMessage"></div>
        `;

        document.getElementById("skillsForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const data = {
                student_id: studentData.student_id,
                skills: document.getElementById("skills").value
            };
            try {
                const res = await fetch("http://127.0.0.1:5000/add-skills", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data)
                });
                const result = await res.json();
                document.getElementById("skillMessage").innerText = result.message || result.error;
            } catch (err) {
                document.getElementById("skillMessage").innerText = "Error connecting to server.";
                console.error(err);
            }
        });
    }

    // ---------- Render Certifications ----------
    function renderCertifications() {
        mainContent.innerHTML = `
            <h1>Certifications</h1>
            <form id="certForm">
                <label>Certificate Name:</label><br>
                <input type="text" id="certificate_name" required><br><br>
                <label>Issuing Organization:</label><br>
                <input type="text" id="issuing_org" required><br><br>
                <label>Issue Year:</label><br>
                <input type="text" id="issue_year" required><br><br>
                <button type="submit">Add Certification</button>
            </form>
            <div id="certMessage"></div>
        `;

        document.getElementById("certForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const data = {
                student_id: studentData.student_id,
                certificate_name: document.getElementById("certificate_name").value,
                issuing_org: document.getElementById("issuing_org").value,
                issue_year: document.getElementById("issue_year").value
            };
            try {
                const res = await fetch("http://127.0.0.1:5000/add-certification", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data)
                });
                const result = await res.json();
                document.getElementById("certMessage").innerText = result.message || result.error;
            } catch (err) {
                document.getElementById("certMessage").innerText = "Error connecting to server.";
                console.error(err);
            }
        });
    }

    // ---------- Sidebar Clicks ----------
    document.getElementById("menuGeneral").addEventListener("click", renderGeneralInfo);
    document.getElementById("menuEducation").addEventListener("click", renderEducation);
    document.getElementById("menuExperience").addEventListener("click", renderExperience);
    document.getElementById("menuSkills").addEventListener("click", renderSkills);
    document.getElementById("menuCertifications").addEventListener("click", renderCertifications);

    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("studentData"); // Clear login info
        alert("Logged out!");
        window.location.href = "index.html";
    });

    // ---------- Default Load ----------
    renderGeneralInfo();

});

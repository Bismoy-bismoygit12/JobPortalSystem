// =========================
// Student Dashboard JS
// =========================
document.addEventListener("DOMContentLoaded", () => {

    const mainContent = document.querySelector(".content");

    // ---------- Global Student Data ----------
    let studentData = {
        student_id: localStorage.getItem("student_id") || null,
        name: "",
        email: "",
        password: "",
        department: "",
        phone: "",
        address: ""
    };

    // ---------- Fetch Student Info ----------
    async function fetchStudentData() {
        if (!studentData.student_id) return;
        try {
            const res = await fetch(`http://127.0.0.1:5000/student/${studentData.student_id}`);
            const data = await res.json();
            if (!data.error) {
                Object.assign(studentData, data); // update local studentData
                renderGeneralInfo();
            }
        } catch (err) {
            console.error("Error fetching student data:", err);
        }
    }

    // ---------- Render General Info (Read-only) ----------
    function renderGeneralInfo() {
        mainContent.innerHTML = `
            <h1>General Info</h1>
            <div id="generalInfo">
                <p><strong>Name:</strong> ${studentData.name}</p>
                <p><strong>Email:</strong> ${studentData.email}</p>
                <p><strong>Password:</strong> ${studentData.password}</p>
                <p><strong>Department:</strong> ${studentData.department}</p>
                <p><strong>Phone:</strong> ${studentData.phone}</p>
                <p><strong>Address:</strong> ${studentData.address}</p>
                <button id="updateProfileBtn">Update Profile</button>
            </div>
        `;

        // Show Update Profile button but no real functionality
        document.getElementById("updateProfileBtn").addEventListener("click", () => {
            alert("Update Profile feature not implemented.");
        });
    }

    // ---------- Render Education ----------
    function renderEducation() {
        mainContent.innerHTML = `
            <h1>Education</h1>
            <form id="educationForm">
                <label>Degree</label><input type="text" id="degree" required><br>
                <label>Institute</label><input type="text" id="institute" required><br>
                <label>Passing Year</label><input type="text" id="passing_year" required><br>
                <label>Result</label><input type="text" id="result" required><br>
                <button type="submit">Add Education</button>
                <div id="eduMessage"></div>
            </form>
        `;

        document.getElementById("educationForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const data = {
                student_id: studentData.student_id,
                degree: document.getElementById("degree").value,
                institute: document.getElementById("institute").value,
                passing_year: document.getElementById("passing_year").value,
                result: document.getElementById("result").value
            };
            try {
                const res = await fetch("http://127.0.0.1:5000/add-education", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data)
                });
                const result = await res.json();
                document.getElementById("eduMessage").textContent = result.message || result.error;
            } catch (err) {
                document.getElementById("eduMessage").textContent = "Error connecting to server.";
                console.error(err);
            }
        });
    }

    // ---------- Render Experience ----------
    function renderExperience() {
        mainContent.innerHTML = `
            <h1>Experience</h1>
            <form id="experienceForm">
                <label>Company</label><input type="text" id="company" required><br>
                <label>Position</label><input type="text" id="position" required><br>
                <label>Duration</label><input type="text" id="duration" required><br>
                <label>Description</label><input type="text" id="description" required><br>
                <button type="submit">Add Experience</button>
                <div id="expMessage"></div>
            </form>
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
                document.getElementById("expMessage").textContent = result.message || result.error;
            } catch (err) {
                document.getElementById("expMessage").textContent = "Error connecting to server.";
                console.error(err);
            }
        });
    }

    // ---------- Render Skills ----------
    function renderSkills() {
        mainContent.innerHTML = `
            <h1>Skills</h1>
            <form id="skillsForm">
                <label>Enter Skills (comma separated)</label><input type="text" id="skills" required><br>
                <button type="submit">Add Skills</button>
                <div id="skillMessage"></div>
            </form>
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
                document.getElementById("skillMessage").textContent = result.message || result.error;
            } catch (err) {
                document.getElementById("skillMessage").textContent = "Error connecting to server.";
                console.error(err);
            }
        });
    }

    // ---------- Render Certifications ----------
    function renderCertifications() {
        mainContent.innerHTML = `
            <h1>Certifications</h1>
            <form id="certForm">
                <label>Certificate Name</label><input type="text" id="certificate_name" required><br>
                <label>Issuing Organization</label><input type="text" id="issuing_org" required><br>
                <label>Issue Year</label><input type="text" id="issue_year" required><br>
                <button type="submit">Add Certification</button>
                <div id="certMessage"></div>
            </form>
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
                document.getElementById("certMessage").textContent = result.message || result.error;
            } catch (err) {
                document.getElementById("certMessage").textContent = "Error connecting to server.";
                console.error(err);
            }
        });
    }

    // ---------- Render Applied Jobs ----------
    async function renderAppliedJobs() {
        mainContent.innerHTML = `<h1>Applied Jobs</h1><div id="jobsList">Loading...</div>`;
        try {
            const res = await fetch(`http://127.0.0.1:5000/applications/${studentData.student_id}`);
            const data = await res.json();
            const jobsList = document.getElementById("jobsList");
            if (!data.length) jobsList.innerHTML = "<p>No jobs applied yet.</p>";
            else {
                jobsList.innerHTML = "";
                data.forEach(job => {
                    const div = document.createElement("div");
                    div.innerHTML = `<strong>${job.job_title}</strong> at ${job.company} | Status: ${job.status} | Applied on: ${job.applied_at}`;
                    jobsList.appendChild(div);
                });
            }
        } catch (err) {
            document.getElementById("jobsList").textContent = "Error loading applied jobs.";
            console.error(err);
        }
    }

    // ---------- Sidebar Navigation ----------
    document.querySelectorAll(".menu li").forEach(item => {
        item.addEventListener("click", () => {
            const text = item.textContent.trim();
            if (text.includes("General")) renderGeneralInfo();
            else if (text.includes("Education")) renderEducation();
            else if (text.includes("Experience")) renderExperience();
            else if (text.includes("Skills")) renderSkills();
            else if (text.includes("Certifications")) renderCertifications();
            else if (text.includes("Applied Jobs")) renderAppliedJobs();
            else if (text.includes("Logout")) {
                localStorage.removeItem("student_id");
                window.location.href = "login.html";
            }
        });
    });

    // ---------- Initial Load ----------
    fetchStudentData();
});

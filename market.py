from flask import Flask, request, jsonify
import db_connect as db

app = Flask(__name__)

# =========================
# HOME
# =========================
@app.route("/")
def home():
    return "CareerLink Backend is running!"
#test database connection
# =========================
@app.route("/test-db")
def test_db():
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT TOP 1 * FROM Students")
        row = cursor.fetchone()
        conn.close()
        if row:
            return {"message": "Database connected!", "sample_data": str(row)}
        else:
            return {"message": "Database connected but no data in Students table."}
    except Exception as e:
        return {"message": "Database connection failed", "error": str(e)}

# =========================

# =========================
# STUDENT REGISTER
# =========================
@app.route("/register", methods=["POST"])
def register():
    data = request.json
    result = db.register_student(
        data["name"],
        data["email"],
        data["password"],
        data["department"],
        data["phone"],
        data["address"]
    )
    return jsonify(result)

# =========================
# STUDENT LOGIN
# =========================
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    user = db.login_student(data["email"], data["password"])
    if user:
        return jsonify({"message": "Login successful", **user})
    else:
        return jsonify({"message": "Invalid email or password"}), 401

# =========================
# UPDATE CGPA
# =========================
@app.route("/update-cgpa", methods=["POST"])
def update_cgpa():
    data = request.json
    result = db.update_cgpa(data["student_id"], data["cgpa"])
    return jsonify(result)

# =========================
# =========================
# ADD SKILLS
# =========================
@app.route("/add-skills", methods=["POST"])
def add_skills():
    data = request.json
    student_id = data.get("student_id")
    skills = data.get("skills", "")

    if not student_id or not skills:
        return jsonify({"message": "student_id and skills required"}), 400

    conn = db.get_connection()
    cursor = conn.cursor()

    for skill in skills.split(","):
        skill = skill.strip()
        if not skill:
            continue

        # Check if skill exists
        cursor.execute("SELECT skill_id FROM Skills WHERE skill_name=?", (skill,))
        row = cursor.fetchone()
        if row:
            skill_id = row[0]
        else:
            cursor.execute("INSERT INTO Skills (skill_name) VALUES (?)", (skill,))
            conn.commit()
            # Get the last inserted ID using SCOPE_IDENTITY()
            cursor.execute("SELECT SCOPE_IDENTITY()")
            skill_id = int(cursor.fetchone()[0])

        # Link skill to student
        cursor.execute("SELECT * FROM StudentSkills WHERE student_id=? AND skill_id=?", (student_id, skill_id))
        if not cursor.fetchone():
            cursor.execute("INSERT INTO StudentSkills (student_id, skill_id) VALUES (?, ?)", (student_id, skill_id))
            conn.commit()

    conn.close()
    return jsonify({"message": "Skills added successfully"})

# =========================
# ADD EDUCATION
# =========================
@app.route("/add-education", methods=["POST"])
def add_education():
    data = request.json
    result = db.add_education(data["student_id"], data["degree"], data["institute"], data["passing_year"], data["result"])
    return jsonify(result)

# =========================
# ADD EXPERIENCE
# =========================
@app.route("/add-experience", methods=["POST"])
def add_experience():
    data = request.json
    result = db.add_experience(data["student_id"], data["company"], data["position"], data["duration"], data["description"])
    return jsonify(result)

# =========================
# ADD CERTIFICATION
# =========================
@app.route("/add-certification", methods=["POST"])
def add_certification():
    data = request.json
    result = db.add_certification(data["student_id"], data["certificate_name"], data["issuing_org"], data["issue_year"])
    return jsonify(result)

# =========================
# LIST JOBS
# =========================
@app.route("/jobs", methods=["GET"])
def jobs():
    job_list = db.list_jobs()
    return jsonify(job_list)

# =========================
# APPLY FOR JOB
# =========================
@app.route("/apply", methods=["POST"])
def apply():
    data = request.json
    result = db.apply_job(data["student_id"], data["job_id"])
    return jsonify(result)

# =========================
# VIEW APPLICATIONS
# =========================
@app.route("/applications/<int:student_id>", methods=["GET"])
def applications(student_id):
    apps = db.view_applications(student_id)
    return jsonify(apps)

# =========================
# NOTIFICATIONS
# =========================
@app.route("/notifications/<int:student_id>", methods=["GET"])
def notifications(student_id):
    notifs = db.get_notifications(student_id)
    return jsonify(notifs)

@app.route("/add-notification", methods=["POST"])
def add_notification():
    data = request.json
    result = db.add_notification(data["student_id"], data["message"])
    return jsonify(result)

# =========================
# GENERATE CV
# =========================
@app.route("/generate-cv/<int:student_id>", methods=["GET"])
def generate_cv(student_id):
    result = db.generate_cv(student_id)
    return jsonify(result)

# =========================
# RUN SERVER
# =========================
if __name__ == "__main__":
    app.run(debug=True)

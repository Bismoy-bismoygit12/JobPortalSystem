
import pyodbc
import re #regular expressions
from fpdf import FPDF # for pdf Files

# =========================
# DATABASE CONNECTION
# =========================
def get_connection():
    return pyodbc.connect(
        "DRIVER={ODBC Driver 17 for SQL Server};"
        "SERVER=localhost\\SQLEXPRESS;"
        "DATABASE=CareerLink;"
        "Trusted_Connection=yes;"
    )

# =========================
# VALIDATIONS
# =========================
def validate_name(name):
    return bool(re.fullmatch(r"[A-Za-z ]+", name))

def validate_email(email):
    return bool(re.fullmatch(r"[A-Za-z0-9._%+-]+@gmail\.com", email))

def validate_cgpa(cgpa):
    return 0 <= cgpa <= 4

def validate_skills(skills):
    for skill in skills.split(","):
        if not re.fullmatch(r"[A-Za-z ]+", skill.strip()):
            return False
    return True

def validate_year(year):
    return year.isdigit() and len(year) == 4

# =========================
# STUDENT FUNCTIONS
# =========================
def register_student(name, email, password, department, phone, address):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT student_id FROM Students WHERE email=?", (email,))
    if cursor.fetchone():
        conn.close()
        return {"error": "Email already exists"}

    cursor.execute("""
        INSERT INTO Students (name, email, password, department, phone, address)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (name, email, password, department, phone, address))
    conn.commit()
    conn.close()
    return {"message": "Student registered successfully"}

def login_student(email, password):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT student_id, name, cgpa
        FROM Students
        WHERE email=? AND password=?
    """, (email, password))
    user = cursor.fetchone()
    conn.close()
    if user:
        return {"student_id": user[0], "name": user[1], "cgpa": user[2]}
    return None

def update_cgpa(student_id, cgpa):
    if not validate_cgpa(cgpa):
        return {"error": "Invalid CGPA"}

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE Students SET cgpa=? WHERE student_id=?", (cgpa, student_id))
    conn.commit()
    conn.close()
    return {"message": "CGPA updated"}

# # SKILLS FUNCTIONS
# =========================
def add_skills(student_id, skills_str):
    if not validate_skills(skills_str):
        return {"error": "Invalid skills format"}

    skill_list = [s.strip() for s in skills_str.split(",")]
    conn = get_connection()
    cursor = conn.cursor()

    for s in skill_list:
        cursor.execute("SELECT skill_id FROM Skills WHERE skill_name=?", (s,))
        row = cursor.fetchone()
        if row:
            skill_id = row[0]
        else:
            cursor.execute("INSERT INTO Skills (skill_name) VALUES (?)", (s,))
            conn.commit()
            cursor.execute("SELECT skill_id FROM Skills WHERE skill_name=?", (s,))
            skill_id = cursor.fetchone()[0]

        cursor.execute("SELECT id FROM StudentSkills WHERE student_id=? AND skill_id=?", (student_id, skill_id))
        if not cursor.fetchone():
            cursor.execute("INSERT INTO StudentSkills (student_id, skill_id) VALUES (?, ?)", (student_id, skill_id))
            conn.commit()

    conn.close()
    return {"message": "Skills updated"}


# =========================
# EDUCATION FUNCTIONS
# =========================
def add_education(student_id, degree, institute, passing_year, result):
    if not validate_year(str(passing_year)):
        return {"error": "Invalid passing year"}

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO Education (student_id, degree, institute, passing_year, result)
        VALUES (?, ?, ?, ?, ?)
    """, (student_id, degree, institute, int(passing_year), result))
    conn.commit()
    conn.close()
    return {"message": "Education added"}

# =========================
# EXPERIENCE FUNCTIONS
# =========================
def add_experience(student_id, company, position, duration, description):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO Experience (student_id, company, position, duration, description)
        VALUES (?, ?, ?, ?, ?)
    """, (student_id, company, position, duration, description))
    conn.commit()
    conn.close()
    return {"message": "Experience added"}

# =========================
# CERTIFICATIONS FUNCTIONS
# =========================
def add_certification(student_id, certificate_name, issuing_org, issue_year):
    if not validate_year(str(issue_year)):
        return {"error": "Invalid issue year"}

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO Certifications (student_id, certificate_name, issuing_org, issue_year)
        VALUES (?, ?, ?, ?)
    """, (student_id, certificate_name, issuing_org, int(issue_year)))
    conn.commit()
    conn.close()
    return {"message": "Certification added"}

# =========================
# JOB FUNCTIONS
# =========================
def list_jobs():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT j.job_id, j.job_title, c.company_name, j.required_cgpa, j.required_skill, j.salary, j.location
        FROM Jobs j
        JOIN Companies c ON j.company_id = c.company_id
    """)
    jobs = cursor.fetchall()
    conn.close()
    job_list = []
    for j in jobs:
        job_list.append({
            "job_id": j[0],
            "title": j[1],
            "company": j[2],
            "cgpa": float(j[3]),
            "skill": j[4],
            "salary": j[5],
            "location": j[6]
        })
    return job_list

def apply_job(student_id, job_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO Applications (student_id, job_id) VALUES (?, ?)", (student_id, job_id))
    conn.commit()
    conn.close()
    return {"message": "Job applied successfully"}

def view_applications(student_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT j.job_title, c.company_name, a.status, a.applied_at
        FROM Applications a
        JOIN Jobs j ON a.job_id = j.job_id
        JOIN Companies c ON j.company_id = c.company_id
        WHERE a.student_id=?
    """, (student_id,))
    rows = cursor.fetchall()
    conn.close()
    apps = []
    for r in rows:
        apps.append({
            "job_title": r[0],
            "company": r[1],
            "status": r[2],
            "applied_at": str(r[3])
        })
    return apps

# =========================
# NOTIFICATIONS
# =========================
def add_notification(student_id, message):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO Notifications (student_id, message) VALUES (?, ?)", (student_id, message))
    conn.commit()
    conn.close()
    return {"message": "Notification added"}

def get_notifications(student_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT message, created_at, status FROM Notifications WHERE student_id=?", (student_id,))
    rows = cursor.fetchall()
    conn.close()
    notifs = []
    for r in rows:
        notifs.append({"message": r[0], "created_at": str(r[1]), "status": r[2]})
    return notifs

# =========================
# CV GENERATION
# =========================
def generate_cv(student_id):
    conn = get_connection()
    cursor = conn.cursor()

    # Student info
    cursor.execute("SELECT name, cgpa, email FROM Students WHERE student_id=?", (student_id,))
    name, cgpa, email = cursor.fetchone()

    # Skills
    cursor.execute("""
        SELECT s.skill_name
        FROM Skills s
        JOIN StudentSkills ss ON s.skill_id = ss.skill_id
        WHERE ss.student_id=?
    """, (student_id,))
    skills = ", ".join([row[0] for row in cursor.fetchall()])

    # Education
    cursor.execute("SELECT degree, institute, passing_year, result FROM Education WHERE student_id=?", (student_id,))
    edu = cursor.fetchall()

    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)

    pdf.cell(0, 10, f"Name: {name}", ln=True)
    pdf.cell(0, 10, f"Email: {email}", ln=True)
    pdf.cell(0, 10, f"CGPA: {cgpa}", ln=True)
    pdf.cell(0, 10, f"Skills: {skills}", ln=True)
    pdf.cell(0, 10, "Education:", ln=True)

    for degree, inst, year, res in edu:
        pdf.cell(0, 10, f"{degree} - {inst} - {year} - {res}", ln=True)

    pdf_file = f"{name}_CV.pdf"
    pdf.output(pdf_file)
    conn.close()
    return {"message": "CV Created", "file": pdf_file}
def get_education(student_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT degree, institute, passing_year, result
        FROM Education
        WHERE student_id=?
    """, (student_id,))
    rows = cursor.fetchall()
    conn.close()

    return [
        {
            "degree": r[0],
            "institute": r[1],
            "passing_year": r[2],
            "result": r[3]
        } for r in rows
    ]
def get_experience(student_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT company, position, duration, description
        FROM Experience
        WHERE student_id=?
    """, (student_id,))
    rows = cursor.fetchall()
    conn.close()

    return [
        {
            "company": r[0],
            "position": r[1],
            "duration": r[2],
            "description": r[3]
        } for r in rows
    ]
def get_skills(student_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT s.skill_name
        FROM Skills s
        JOIN StudentSkills ss ON s.skill_id = ss.skill_id
        WHERE ss.student_id=?
    """, (student_id,))
    rows = cursor.fetchall()
    conn.close()

    return [r[0] for r in rows]
def get_certifications(student_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT certificate_name, issuing_org, issue_year
        FROM Certifications
        WHERE student_id=?
    """, (student_id,))
    rows = cursor.fetchall()
    conn.close()

    return [
        {
            "certificate_name": r[0],
            "issuing_org": r[1],
            "issue_year": r[2]
        } for r in rows
    ]

-- =============================
-- CREATE DATABASE
-- =============================
CREATE DATABASE CareerLink;
GO

USE CareerLink;
GO

-- =============================
-- STUDENTS TABLE
CREATE TABLE Students (
    student_id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    cgpa DECIMAL(3,2),
    department VARCHAR(100),
    phone VARCHAR(20),
    address VARCHAR(255),
    created_at DATETIME DEFAULT GETDATE()
);


-- =============================
-- COMPANIES TABLE
-- =============================
CREATE TABLE Companies (
    company_id INT PRIMARY KEY IDENTITY(1,1),
    company_name VARCHAR(150),
    industry VARCHAR(100),
    location VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20)
);

-- =============================
-- JOBS TABLE
-- =============================
CREATE TABLE Jobs (
    job_id INT PRIMARY KEY IDENTITY(1,1),
    company_id INT FOREIGN KEY REFERENCES Companies(company_id),
    job_title VARCHAR(150),
    job_description TEXT,
    required_cgpa DECIMAL(3,2),
    required_skill VARCHAR(150),
    salary VARCHAR(100),
    location VARCHAR(100),
    posted_at DATETIME DEFAULT GETDATE()
);


-- =============================
-- APPLICATIONS TABLE (Student applies to jobs)
-- =============================
CREATE TABLE Applications (
    application_id INT PRIMARY KEY IDENTITY(1,1),
    student_id INT FOREIGN KEY REFERENCES Students(student_id),
    job_id INT FOREIGN KEY REFERENCES Jobs(job_id),
    status VARCHAR(50) DEFAULT 'Pending',
    applied_at DATETIME DEFAULT GETDATE()
);
CREATE TABLE Skills (
    skill_id INT PRIMARY KEY IDENTITY(1,1),
    skill_name VARCHAR(100)
);
CREATE TABLE StudentSkills (
    id INT PRIMARY KEY IDENTITY(1,1),
    student_id INT FOREIGN KEY REFERENCES Students(student_id),
    skill_id INT FOREIGN KEY REFERENCES Skills(skill_id)
);

-- =============================
-- EDUCATION TABLE (Auto CV data)
-- =============================
CREATE TABLE Education (
    edu_id INT PRIMARY KEY IDENTITY(1,1),
    student_id INT FOREIGN KEY REFERENCES Students(student_id),
    degree VARCHAR(100),
    institute VARCHAR(150),
    passing_year INT,
    result VARCHAR(20)
);

-- =============================
-- ADMIN TABLE
-- =============================
CREATE TABLE Admins (
    admin_id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255)
);

CREATE TABLE Experience (
    exp_id INT PRIMARY KEY IDENTITY(1,1),
    student_id INT FOREIGN KEY REFERENCES Students(student_id),
    company VARCHAR(150),
    position VARCHAR(100),
    duration VARCHAR(50),
    description TEXT
);
CREATE TABLE Certifications (
    cert_id INT PRIMARY KEY IDENTITY(1,1),
    student_id INT FOREIGN KEY REFERENCES Students(student_id),
    certificate_name VARCHAR(150),
    issuing_org VARCHAR(150),
    issue_year INT
);
CREATE TABLE Notifications (
    notify_id INT PRIMARY KEY IDENTITY(1,1),
    student_id INT FOREIGN KEY REFERENCES Students(student_id),
    message TEXT,
    created_at DATETIME DEFAULT GETDATE(),
    status VARCHAR(20) DEFAULT 'Unread'
);
CREATE TABLE SavedJobs (
    id INT PRIMARY KEY IDENTITY(1,1),
    student_id INT FOREIGN KEY REFERENCES Students(student_id),
    job_id INT FOREIGN KEY REFERENCES Jobs(job_id),
    saved_at DATETIME DEFAULT GETDATE()
);
SELECT * FROM Students;
SELECT * FROM Education;
SELECT * FROM Companies;
SELECT * FROM Jobs;
INSERT INTO Companies (company_name, industry, location, email, phone)
VALUES
('Google', 'Tech', 'Mountain View, CA', 'contact@google.com', '1234567890'),
('Microsoft', 'Tech', 'Redmond, WA', 'contact@microsoft.com', '1234567891'),
('Amazon', 'E-commerce', 'Seattle, WA', 'contact@amazon.com', '1234567892'),
('Apple', 'Tech', 'Cupertino, CA', 'contact@apple.com', '1234567893'),
('Meta', 'Tech', 'Menlo Park, CA', 'contact@meta.com', '1234567894'),
('Tesla', 'Automotive', 'Austin, TX', 'contact@tesla.com', '1234567895'),
('Intel', 'Tech', 'Santa Clara, CA', 'contact@intel.com', '1234567896'),
('IBM', 'Tech', 'Armonk, NY', 'contact@ibm.com', '1234567897'),
('Samsung', 'Tech', 'Seoul, South Korea', 'contact@samsung.com', '1234567898'),
('Oracle', 'Tech', 'Austin, TX', 'contact@oracle.com', '1234567899'),
('Cisco', 'Tech', 'San Jose, CA', 'contact@cisco.com', '1234567800'),
('HP', 'Tech', 'Palo Alto, CA', 'contact@hp.com', '1234567801'),
('NVIDIA', 'Tech', 'Santa Clara, CA', 'contact@nvidia.com', '1234567802'),
('AMD', 'Tech', 'Santa Clara, CA', 'contact@amd.com', '1234567803'),
('Uber', 'Tech', 'San Francisco, CA', 'contact@uber.com', '1234567804'),
('Airbnb', 'Tech', 'San Francisco, CA', 'contact@airbnb.com', '1234567805'),
('Spotify', 'Tech', 'Stockholm, Sweden', 'contact@spotify.com', '1234567806'),
('Netflix', 'Tech', 'Los Gatos, CA', 'contact@netflix.com', '1234567807'),
('Zoom', 'Tech', 'San Jose, CA', 'contact@zoom.com', '1234567808'),
('PayPal', 'FinTech', 'San Jose, CA', 'contact@paypal.com', '1234567809'),
('Stripe', 'FinTech', 'San Francisco, CA', 'contact@stripe.com', '1234567810'),
('Adobe', 'Tech', 'San Jose, CA', 'contact@adobe.com', '1234567811'),
('LinkedIn', 'Tech', 'Sunnyvale, CA', 'contact@linkedin.com', '1234567812'),
('Dropbox', 'Tech', 'San Francisco, CA', 'contact@dropbox.com', '1234567813'),
('Slack', 'Tech', 'San Francisco, CA', 'contact@slack.com', '1234567814'),
('Twitter', 'Tech', 'San Francisco, CA', 'contact@twitter.com', '1234567815'),
('Square', 'FinTech', 'San Francisco, CA', 'contact@square.com', '1234567816'),
('Flipkart', 'E-commerce', 'Bangalore, India', 'contact@flipkart.com', '1234567817'),
('TCS', 'Tech', 'Mumbai, India', 'contact@tcs.com', '1234567818'),
('Infosys', 'Tech', 'Bangalore, India', 'contact@infosys.com', '1234567819');
INSERT INTO Jobs (company_id, job_title, job_description, required_cgpa, required_skill, salary, location)
VALUES
(1, 'Software Engineer', 'Develop backend systems', 3.00, 'Python, SQL, Django', '60,000 BDT', 'Dhaka'),
(2, 'Data Analyst', 'Analyze company data', 3.20, 'SQL, Excel, Python', '55,000 BDT', 'Dhaka'),
(3, 'Web Developer', 'Build and maintain websites', 2.80, 'HTML, CSS, JavaScript', '50,000 BDT', 'Dhaka'),
(4, 'System Administrator', 'Manage servers and network', 2.50, 'Linux, Networking', '50,000 BDT', 'Dhaka'),
(5, 'AI Engineer', 'Develop AI solutions', 3.50, 'Python, Machine Learning, AI', '70,000 BDT', 'Dhaka'),
(6, 'Frontend Developer', 'Build interactive UI', 3.00, 'HTML, CSS, React', '55,000 BDT', 'Dhaka'),
(7, 'Backend Developer', 'Server-side development', 3.00, 'Python, Node.js, SQL', '60,000 BDT', 'Dhaka'),
(8, 'Mobile App Developer', 'Develop Android/iOS apps', 3.00, 'Java, Kotlin, Swift', '60,000 BDT', 'Dhaka'),
(9, 'DevOps Engineer', 'Manage CI/CD pipelines', 3.20, 'Docker, Kubernetes', '65,000 BDT', 'Dhaka'),
(10, 'Cloud Engineer', 'Cloud infrastructure management', 3.00, 'AWS, Azure, Cloud', '65,000 BDT', 'Dhaka');
INSERT INTO Students (name, email, password, department, phone, address)
VALUES ('Akhi', 'akhi@gmail.com', 'password123', 'CSE', '0123456789', 'Dhaka');


/* Reset and Base Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background-color: #0f172a; /* Sleek dark blue/grey background */
    color: #f8fafc;
    line-height: 1.6;
    padding: 0 20px;
}

/* Header Section */
header {
    text-align: center;
    padding: 80px 0 50px 0;
}

header h1 {
    font-size: 3rem;
    margin-bottom: 10px;
}

.highlight {
    color: #38bdf8; /* Electric blue accent */
}

header p {
    font-size: 1.2rem;
    color: #94a3b8;
}

/* Sections Shared Styling */
section {
    max-width: 900px;
    margin: 60px auto;
}

h2 {
    font-size: 2rem;
    margin-bottom: 25px;
    border-bottom: 2px solid #334155;
    padding-bottom: 10px;
}

/* Skills Section */
.skills-container {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.skill-badge {
    background-color: #1e293b;
    border: 1px solid #334155;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 0.95rem;
    color: #e2e8f0;
}

/* Projects Grid Section */
.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 25px;
}

.project-card {
    background-color: #1e293b;
    border: 1px solid #334155;
    padding: 25px;
    border-radius: 12px;
    transition: transform 0.3s ease, border-color 0.3s ease;
}

.project-card:hover {
    transform: translateY(-5px);
    border-color: #38bdf8;
}

.project-card h3 {
    margin-bottom: 12px;
    color: #38bdf8;
}

.project-card p {
    color: #94a3b8;
    margin-bottom: 20px;
    font-size: 0.95rem;
}

.project-link {
    display: inline-block;
    background-color: #38bdf8;
    color: #0f172a;
    padding: 10px 20px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
    font-size: 0.9rem;
    transition: background-color 0.2s;
}

.project-link:hover {
    background-color: #7dd3fc;
}

/* Contact Footer Section */
footer {
    text-align: center;
    padding: 60px 0;
    margin-top: 100px;
    border-top: 1px solid #334155;
    color: #94a3b8;
}

.email {
    color: #38bdf8;
    font-weight: bold;
    margin-top: 100px;
    margin-top: 5px;
}
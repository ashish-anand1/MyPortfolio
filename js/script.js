// A single object to hold all of your portfolio data
const portfolioData = {
    // Existing data from the previous response
    skills: [
        "HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap", "Node.js", "Express", "MongoDB","ReactJs", "SQL", "Git", "REST APIs"
    ],
    projects: [
        {
            title: "E-Commerce Inventory System",
            description: "A full-stack application using the MERN stack to manage customer orders and inventory.",
            link: "https://github.com/ashishanand01/e-commerce-inventory-system",
            technologies: ["JavaScript", "Node.js", "Express", "MongoDB", "Bootstrap"]
        },
        {
            title: "Personal Blog Platform",
            description: "A custom blog platform built to demonstrate a strong understanding of API integration and front-end state management.",
            link: "https://github.com/ashishanand01/personal-blog",
            technologies: ["HTML", "CSS", "JavaScript", "React (for component logic)"]
        },
        {
            title: "Movie Search App",
            description: "A front-end application that uses an external API to search for movies and display details.",
            link: "https://github.com/ashishanand01/movie-search-app",
            technologies: ["HTML", "CSS", "JavaScript", "AJAX", "Bootstrap"]
        }
    ],

    // New data for Education, Experience, and Contact
    education: [
        {
            degree: "Bachelor of Science in Computer Science",
            university: "Lovely Professional University, Punjab",
            years: "2019 - 2023",
            gpa: "7.48/10.0",
        },
    ],
    experience: [
        {
            title: "Software Developer",
            company: "Tech Solutions Inc.",
            years: "2023 - Present",
            responsibilities: [
                "Developed and maintained responsive web applications, contributing to a 15% increase in user engagement.",
                "Collaborated with cross-functional teams to define, design, and ship new features.",
                "Optimized application performance by refactoring legacy code and implementing efficient data fetching strategies."
            ]
        },
        {
            title: "Full Stack Intern",
            company: "Innovate Web Services",
            years: "2022 - 2023",
            responsibilities: [
                "Assisted in the development of a company-wide project management tool.",
                "Gained hands-on experience with the MERN stack and agile development methodologies.",
                "Contributed to building RESTful APIs and front-end components."
            ]
        }
    ],
    contact: {
        email: "ashishanand8202@gmail.com",
        phone: "+91-7273848523",
        location: "Delhi, India"
    }
};

// Function to render skills
function renderSkills() {
    const skillsContainer = document.getElementById('skills-container');
    skillsContainer.innerHTML = '';
    portfolioData.skills.forEach(skill => {
        const badge = document.createElement('span');
        badge.className = 'badge bg-primary rounded-pill me-2 mb-2';
        badge.textContent = skill;
        skillsContainer.appendChild(badge);
    });
}

// Function to render projects
function renderProjects() {
    const projectsContainer = document.getElementById('projects-container');
    projectsContainer.innerHTML = '';
    portfolioData.projects.forEach(project => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6';
        
        const card = document.createElement('div');
        card.className = 'card h-100 shadow project-card';

        card.innerHTML = `
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${project.title}</h5>
                <p class="card-text">${project.description}</p>
                <div class="mt-auto">
                    <p class="card-text text-muted small"><strong>Tech:</strong> ${project.technologies.join(', ')}</p>
                    <a href="${project.link}" target="_blank" class="btn btn-outline-primary">View on GitHub</a>
                </div>
            </div>
        `;
        col.appendChild(card);
        projectsContainer.appendChild(col);
    });
}

// New function to render education
function renderEducation() {
    const educationContainer = document.getElementById('education-container');
    educationContainer.innerHTML = '';
    portfolioData.education.forEach(edu => {
        const card = document.createElement('div');
        card.className = 'card mb-3 shadow-sm';
        card.innerHTML = `
            <div class="card-body">
                <h5 class="card-title">${edu.degree}</h5>
                <h6 class="card-subtitle mb-2 text-muted">${edu.university} | ${edu.years}</h6>
                <p class="card-text"><strong>GPA:</strong> ${edu.gpa}</p>
            </div>
        `;
        educationContainer.appendChild(card);
    });
}

// New function to render experience
function renderExperience() {
    const experienceContainer = document.getElementById('experience-container');
    experienceContainer.innerHTML = '';
    portfolioData.experience.forEach(exp => {
        const card = document.createElement('div');
        card.className = 'card mb-3 shadow-sm';
        let responsibilitiesList = exp.responsibilities.map(item => `<li>${item}</li>`).join('');
        card.innerHTML = `
            <div class="card-body">
                <h5 class="card-title">${exp.title}</h5>
                <h6 class="card-subtitle mb-2 text-muted">${exp.company} | ${exp.years}</h6>
                <ul>${responsibilitiesList}</ul>
            </div>
        `;
        experienceContainer.appendChild(card);
    });
}

// New function to render contact
function renderContact() {
    const contactContainer = document.getElementById('contact-details');
    contactContainer.innerHTML = `
        <div class="d-flex flex-column flex-md-row justify-content-center align-items-center gap-3">
            <div class="d-flex align-items-center"><i class="bi bi-envelope me-2 fs-4 text-primary"></i><span>${portfolioData.contact.email}</span></div>
            <div class="d-flex align-items-center"><i class="bi bi-phone me-2 fs-4 text-primary"></i><span>${portfolioData.contact.phone}</span></div>
            <div class="d-flex align-items-center"><i class="bi bi-geo-alt me-2 fs-4 text-primary"></i><span>${portfolioData.contact.location}</span></div>
        </div>
    `;
}

// Run the rendering functions when the page loads
document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderProjects();
    renderEducation();
    renderExperience();
    renderContact();
});
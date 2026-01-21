// Global Variables
let selectedTheme = 'modern';
let portfolioData = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeThemeSelector();
    initializePhotoUpload();
    initializeFormValidation();
});

// Theme Selection
function initializeThemeSelector() {
    const themeOptions = document.querySelectorAll('.theme-option');
    
    // Set first theme as active
    themeOptions[0].classList.add('active');
    
    themeOptions.forEach(option => {
        option.addEventListener('click', function() {
            themeOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            selectedTheme = this.dataset.theme;
            document.getElementById('selectedTheme').value = selectedTheme;
        });
    });
}

// Photo Upload Preview
function initializePhotoUpload() {
    const photoInput = document.getElementById('photo');
    const photoPreview = document.getElementById('photoPreview');
    
    photoInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                photoPreview.innerHTML = `<img src="${e.target.result}" alt="Profile Photo">`;
                photoPreview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });
}

// Form Validation
function initializeFormValidation() {
    const form = document.getElementById('portfolioForm');
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

function validateField(field) {
    if (!field.value.trim()) {
        field.style.borderColor = 'var(--danger-color)';
        return false;
    } else {
        field.style.borderColor = 'var(--border-color)';
        return true;
    }
}

// Add Education
function addEducation() {
    const container = document.getElementById('educationContainer');
    const newItem = document.createElement('div');
    newItem.className = 'education-item';
    newItem.innerHTML = `
        <input type="text" name="edu_degree[]" placeholder="Degree (e.g., B.Tech in Computer Science)" class="half-width">
        <input type="text" name="edu_institution[]" placeholder="College/University Name" class="half-width">
        <input type="text" name="edu_year[]" placeholder="Year (e.g., 2020-2024)" class="half-width">
        <button type="button" class="btn btn-secondary" onclick="this.parentElement.remove()" style="margin-top: 10px;">
            <i class="fas fa-trash"></i> Remove
        </button>
    `;
    container.appendChild(newItem);
}

// Add Project
function addProject() {
    const container = document.getElementById('projectsContainer');
    const newItem = document.createElement('div');
    newItem.className = 'project-item';
    newItem.innerHTML = `
        <input type="text" name="project_name[]" placeholder="Project Name" class="full-width">
        <textarea name="project_desc[]" rows="2" placeholder="Project description..." class="full-width"></textarea>
        <input type="text" name="project_tech[]" placeholder="Technologies Used" class="half-width">
        <input type="url" name="project_link[]" placeholder="Project Link (optional)" class="half-width">
        <button type="button" class="btn btn-secondary" onclick="this.parentElement.remove()" style="margin-top: 10px;">
            <i class="fas fa-trash"></i> Remove
        </button>
    `;
    container.appendChild(newItem);
}

// Add Experience
function addExperience() {
    const container = document.getElementById('experienceContainer');
    const newItem = document.createElement('div');
    newItem.className = 'experience-item';
    newItem.innerHTML = `
        <input type="text" name="exp_position[]" placeholder="Position/Role" class="half-width">
        <input type="text" name="exp_company[]" placeholder="Company का नाम" class="half-width">
        <input type="text" name="exp_duration[]" placeholder="Duration (e.g., Jan 2023 - Present)" class="half-width">
        <textarea name="exp_desc[]" rows="2" placeholder="Work description..." class="full-width"></textarea>
        <button type="button" class="btn btn-secondary" onclick="this.parentElement.remove()" style="margin-top: 10px;">
            <i class="fas fa-trash"></i> Remove
        </button>
    `;
    container.appendChild(newItem);
}

// AI Text Enhancement
async function enhanceText(fieldType) {
    const field = document.getElementById(fieldType);
    const originalText = field.value.trim();
    
    if (!originalText) {
        alert('Please write some text first!');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch('/enhance-text', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: originalText,
                field_type: fieldType
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            field.value = data.enhanced;
            field.style.borderColor = 'var(--success-color)';
            setTimeout(() => {
                field.style.borderColor = 'var(--border-color)';
            }, 2000);
        }
    } catch (error) {
        console.error('Enhancement error:', error);
        alert('AI Enhancement error occurred. Please try again.');
    }
    
    hideLoading();
}

// Collect Form Data
function collectFormData() {
    const formData = new FormData(document.getElementById('portfolioForm'));
    
    portfolioData = {
        name: formData.get('name'),
        title: formData.get('title'),
        about: formData.get('about'),
        skills: formData.get('skills').split(',').map(s => s.trim()),
        email: formData.get('email'),
        phone: formData.get('phone'),
        linkedin: formData.get('linkedin'),
        github: formData.get('github'),
        theme: formData.get('theme'),
        photo: document.querySelector('#photoPreview img')?.src || '',
        education: [],
        projects: [],
        experience: []
    };
    
    // Collect Education
    const eduDegrees = formData.getAll('edu_degree[]');
    const eduInstitutions = formData.getAll('edu_institution[]');
    const eduYears = formData.getAll('edu_year[]');
    
    for (let i = 0; i < eduDegrees.length; i++) {
        if (eduDegrees[i].trim()) {
            portfolioData.education.push({
                degree: eduDegrees[i],
                institution: eduInstitutions[i],
                year: eduYears[i]
            });
        }
    }
    
    // Collect Projects
    const projectNames = formData.getAll('project_name[]');
    const projectDescs = formData.getAll('project_desc[]');
    const projectTechs = formData.getAll('project_tech[]');
    const projectLinks = formData.getAll('project_link[]');
    
    for (let i = 0; i < projectNames.length; i++) {
        if (projectNames[i].trim()) {
            portfolioData.projects.push({
                name: projectNames[i],
                description: projectDescs[i],
                technologies: projectTechs[i],
                link: projectLinks[i]
            });
        }
    }
    
    // Collect Experience
    const expPositions = formData.getAll('exp_position[]');
    const expCompanies = formData.getAll('exp_company[]');
    const expDurations = formData.getAll('exp_duration[]');
    const expDescs = formData.getAll('exp_desc[]');
    
    for (let i = 0; i < expPositions.length; i++) {
        if (expPositions[i].trim()) {
            portfolioData.experience.push({
                position: expPositions[i],
                company: expCompanies[i],
                duration: expDurations[i],
                description: expDescs[i]
            });
        }
    }
    
    return portfolioData;
}

// Generate Preview
function generatePreview() {
    const data = collectFormData();
    
    if (!data.name || !data.title || !data.about) {
        alert('Please fill all required fields (Name, Title, About)');
        return;
    }
    
    const previewHTML = generatePortfolioHTML(data);
    
    document.getElementById('previewContainer').innerHTML = previewHTML;
    document.getElementById('previewSection').classList.add('active');
}

// Close Preview
function closePreview() {
    document.getElementById('previewSection').classList.remove('active');
}

// Generate Portfolio HTML
function generatePortfolioHTML(data) {
    const themes = {
        modern: {
            primaryColor: '#667eea',
            secondaryColor: '#764ba2',
            bgColor: '#f9fafb'
        },
        classic: {
            primaryColor: '#1e3a8a',
            secondaryColor: '#1e40af',
            bgColor: '#f0f9ff'
        },
        minimal: {
            primaryColor: '#374151',
            secondaryColor: '#1f2937',
            bgColor: '#ffffff'
        },
        creative: {
            primaryColor: '#ec4899',
            secondaryColor: '#8b5cf6',
            bgColor: '#fdf4ff'
        }
    };
    
    const theme = themes[data.theme] || themes.modern;
    
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.name} - Portfolio</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Poppins', sans-serif;
            background: ${theme.bgColor};
            color: #333;
            line-height: 1.6;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        /* Header Section */
        .header {
            background: linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 100%);
            color: white;
            padding: 80px 40px;
            text-align: center;
        }
        
        .profile-photo {
            width: 150px;
            height: 150px;
            border-radius: 50%;
            object-fit: cover;
            border: 5px solid white;
            margin-bottom: 20px;
            box-shadow: 0 8px 16px rgba(0,0,0,0.2);
        }
        
        .header h1 {
            font-size: 48px;
            margin-bottom: 10px;
            font-weight: 700;
        }
        
        .header .title {
            font-size: 24px;
            opacity: 0.95;
            font-weight: 300;
        }
        
        .contact-info {
            margin-top: 20px;
            display: flex;
            justify-content: center;
            gap: 30px;
            flex-wrap: wrap;
        }
        
        .contact-info a {
            color: white;
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
        }
        
        .contact-info a:hover {
            transform: translateY(-2px);
            opacity: 0.8;
        }
        
        /* Section Styles */
        .section {
            padding: 60px 40px;
        }
        
        .section:nth-child(even) {
            background: white;
        }
        
        .section-title {
            font-size: 32px;
            margin-bottom: 30px;
            color: ${theme.primaryColor};
            text-align: center;
            position: relative;
            padding-bottom: 15px;
        }
        
        .section-title:after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 80px;
            height: 4px;
            background: linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 100%);
            border-radius: 2px;
        }
        
        /* About Section */
        .about-content {
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
            font-size: 18px;
            line-height: 1.8;
            color: #555;
        }
        
        /* Skills Section */
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 20px;
            max-width: 900px;
            margin: 0 auto;
        }
        
        .skill-item {
            background: white;
            padding: 20px;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
            border: 2px solid transparent;
        }
        
        .skill-item:hover {
            transform: translateY(-5px);
            border-color: ${theme.primaryColor};
            box-shadow: 0 8px 16px rgba(0,0,0,0.15);
        }
        
        .skill-item i {
            font-size: 32px;
            color: ${theme.primaryColor};
            margin-bottom: 10px;
        }
        
        /* Education & Experience */
        .timeline {
            max-width: 900px;
            margin: 0 auto;
        }
        
        .timeline-item {
            background: white;
            padding: 25px;
            border-radius: 12px;
            margin-bottom: 20px;
            border-left: 4px solid ${theme.primaryColor};
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        
        .timeline-item h3 {
            color: ${theme.primaryColor};
            margin-bottom: 8px;
            font-size: 22px;
        }
        
        .timeline-item .subtitle {
            color: #666;
            margin-bottom: 5px;
            font-weight: 500;
        }
        
        .timeline-item .date {
            color: #999;
            font-size: 14px;
            margin-bottom: 10px;
        }
        
        /* Projects */
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .project-card {
            background: white;
            border-radius: 12px;
            padding: 30px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
        }
        
        .project-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.15);
        }
        
        .project-card h3 {
            color: ${theme.primaryColor};
            margin-bottom: 15px;
            font-size: 22px;
        }
        
        .project-card p {
            color: #555;
            margin-bottom: 15px;
            line-height: 1.6;
        }
        
        .project-tech {
            color: #666;
            font-size: 14px;
            margin-bottom: 15px;
            font-weight: 500;
        }
        
        .project-link {
            display: inline-block;
            color: ${theme.primaryColor};
            text-decoration: none;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        
        .project-link:hover {
            color: ${theme.secondaryColor};
        }
        
        /* Footer */
        .footer {
            background: #1f2937;
            color: white;
            text-align: center;
            padding: 30px;
        }
        
        @media (max-width: 768px) {
            .header h1 {
                font-size: 32px;
            }
            
            .section {
                padding: 40px 20px;
            }
            
            .contact-info {
                flex-direction: column;
                gap: 15px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <header class="header">
            ${data.photo ? `<img src="${data.photo}" alt="${data.name}" class="profile-photo">` : ''}
            <h1>${data.name}</h1>
            <p class="title">${data.title}</p>
            <div class="contact-info">
                ${data.email ? `<a href="mailto:${data.email}"><i class="fas fa-envelope"></i> ${data.email}</a>` : ''}
                ${data.phone ? `<a href="tel:${data.phone}"><i class="fas fa-phone"></i> ${data.phone}</a>` : ''}
                ${data.linkedin ? `<a href="${data.linkedin}" target="_blank"><i class="fab fa-linkedin"></i> LinkedIn</a>` : ''}
                ${data.github ? `<a href="${data.github}" target="_blank"><i class="fab fa-github"></i> GitHub</a>` : ''}
            </div>
        </header>
        
        <!-- About Section -->
        <section class="section">
            <h2 class="section-title">About Me</h2>
            <div class="about-content">
                <p>${data.about}</p>
            </div>
        </section>
        
        <!-- Skills Section -->
        ${data.skills.length > 0 ? `
        <section class="section">
            <h2 class="section-title">Skills</h2>
            <div class="skills-grid">
                ${data.skills.map(skill => `
                    <div class="skill-item">
                        <i class="fas fa-code"></i>
                        <p>${skill}</p>
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}
        
        <!-- Education Section -->
        ${data.education.length > 0 ? `
        <section class="section">
            <h2 class="section-title">Education</h2>
            <div class="timeline">
                ${data.education.map(edu => `
                    <div class="timeline-item">
                        <h3>${edu.degree}</h3>
                        <p class="subtitle">${edu.institution}</p>
                        <p class="date">${edu.year}</p>
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}
        
        <!-- Projects Section -->
        ${data.projects.length > 0 ? `
        <section class="section">
            <h2 class="section-title">Projects</h2>
            <div class="projects-grid">
                ${data.projects.map(project => `
                    <div class="project-card">
                        <h3>${project.name}</h3>
                        <p>${project.description}</p>
                        ${project.technologies ? `<p class="project-tech"><strong>Tech:</strong> ${project.technologies}</p>` : ''}
                        ${project.link ? `<a href="${project.link}" class="project-link" target="_blank">View Project <i class="fas fa-external-link-alt"></i></a>` : ''}
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}
        
        <!-- Experience Section -->
        ${data.experience.length > 0 ? `
        <section class="section">
            <h2 class="section-title">Experience</h2>
            <div class="timeline">
                ${data.experience.map(exp => `
                    <div class="timeline-item">
                        <h3>${exp.position}</h3>
                        <p class="subtitle">${exp.company}</p>
                        <p class="date">${exp.duration}</p>
                        <p>${exp.description}</p>
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}
    </div>
    
    <!-- Footer -->
    <footer class="footer">
        <p>&copy; ${new Date().getFullYear()} ${data.name}. All rights reserved.</p>
        <p style="margin-top: 10px; font-size: 14px; opacity: 0.8;">Made with AI Portfolio Generator</p>
    </footer>
</body>
</html>
    `;
}

// Generate Portfolio (Final)
async function generatePortfolio() {
    const data = collectFormData();
    
    if (!data.name || !data.title || !data.about) {
        alert('Please fill all required fields!');
        return;
    }
    
    showLoading();
    
    try {
        // Generate preview directly
        setTimeout(() => {
            generatePreview();
            hideLoading();
        }, 1500);
    } catch (error) {
        console.error('Generation error:', error);
        alert('Error generating portfolio.');
        hideLoading();
    }
}

// Download as HTML
function downloadHTML() {
    const htmlContent = document.getElementById('previewContainer').innerHTML;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${portfolioData.name.replace(/\s+/g, '_')}_Portfolio.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Download as PDF
function downloadPDF() {
    alert('PDF Download feature coming soon! For now, download HTML.');
    // You can integrate html2pdf.js library here
    /*
    const element = document.getElementById('previewContainer');
    const opt = {
        margin: 0,
        filename: `${portfolioData.name}_Portfolio.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
    */
}

// Loading Functions
function showLoading() {
    document.getElementById('loadingOverlay').classList.add('active');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('active');
}

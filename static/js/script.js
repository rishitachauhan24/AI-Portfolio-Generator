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
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
            field.value = data.enhanced;
            field.style.borderColor = 'var(--success-color)';
            showMessage('Text enhanced successfully!', 'success');
            setTimeout(() => {
                field.style.borderColor = 'var(--border-color)';
            }, 2000);
        } else {
            throw new Error(data.error || 'Enhancement failed');
        }
    } catch (error) {
        console.error('Enhancement error:', error);
        showMessage('AI Enhancement error: ' + error.message, 'error');
    } finally {
        hideLoading();
    }
}

// Show message to user
function showMessage(message, type) {
    const existingMessage = document.querySelector('.message-toast');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-toast ${type}`;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        messageDiv.classList.remove('show');
        setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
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
        professional: {
            primaryColor: '#2563eb',
            secondaryColor: '#1e40af',
            accentColor: '#3b82f6',
            bgColor: '#f8fafc',
            textColor: '#1e293b'
        },
        elegant: {
            primaryColor: '#6366f1',
            secondaryColor: '#4f46e5',
            accentColor: '#818cf8',
            bgColor: '#fafafa',
            textColor: '#18181b'
        },
        techpro: {
            primaryColor: '#0891b2',
            secondaryColor: '#0e7490',
            accentColor: '#06b6d4',
            bgColor: '#f0fdfa',
            textColor: '#134e4a'
        },
        classic: {
            primaryColor: '#64748b',
            secondaryColor: '#475569',
            accentColor: '#94a3b8',
            bgColor: '#ffffff',
            textColor: '#334155'
        },
        // Backward compatibility
        corporate: {
            primaryColor: '#2563eb',
            secondaryColor: '#1e40af',
            accentColor: '#3b82f6',
            bgColor: '#f8fafc',
            textColor: '#1e293b'
        },
        executive: {
            primaryColor: '#6366f1',
            secondaryColor: '#4f46e5',
            accentColor: '#818cf8',
            bgColor: '#fafafa',
            textColor: '#18181b'
        },
        tech: {
            primaryColor: '#0891b2',
            secondaryColor: '#0e7490',
            accentColor: '#06b6d4',
            bgColor: '#f0fdfa',
            textColor: '#134e4a'
        },
        minimal: {
            primaryColor: '#64748b',
            secondaryColor: '#475569',
            accentColor: '#94a3b8',
            bgColor: '#ffffff',
            textColor: '#334155'
        },
        modern: {
            primaryColor: '#2563eb',
            secondaryColor: '#1e40af',
            accentColor: '#3b82f6',
            bgColor: '#f8fafc',
            textColor: '#1e293b'
        },
        creative: {
            primaryColor: '#0891b2',
            secondaryColor: '#0e7490',
            accentColor: '#06b6d4',
            bgColor: '#f0fdfa',
            textColor: '#134e4a'
        }
    };
    
    const theme = themes[data.theme] || themes.modern;
    
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.name} - Professional Portfolio</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: ${theme.bgColor};
            color: ${theme.textColor};
            line-height: 1.7;
            font-size: 15px;
        }
        
        .container {
            max-width: 1100px;
            margin: 0 auto;
            background: white;
            box-shadow: 0 0 40px rgba(0,0,0,0.08);
        }
        
        /* Header Section - Resume Style */
        .header {
            background: linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 100%);
            color: white;
            padding: 50px 60px;
            position: relative;
        }
        
        .header-content {
            display: flex;
            align-items: center;
            gap: 40px;
        }
        
        .profile-photo {
            width: 140px;
            height: 140px;
            border-radius: 8px;
            object-fit: cover;
            border: 4px solid rgba(255,255,255,0.3);
            box-shadow: 0 8px 24px rgba(0,0,0,0.2);
        }
        
        .header-text {
            flex: 1;
        }
        
        .header h1 {
            font-family: 'Playfair Display', serif;
            font-size: 42px;
            margin-bottom: 8px;
            font-weight: 700;
            letter-spacing: -0.5px;
        }
        
        .header .title {
            font-size: 20px;
            opacity: 0.95;
            font-weight: 400;
            margin-bottom: 20px;
            letter-spacing: 0.3px;
        }
        
        .contact-info {
            display: flex;
            gap: 25px;
            flex-wrap: wrap;
            font-size: 14px;
        }
        
        .contact-info a {
            color: rgba(255,255,255,0.95);
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.2s ease;
        }
        
        .contact-info a:hover {
            color: white;
            transform: translateX(2px);
        }
        
        .contact-info i {
            opacity: 0.8;
        }
        
        /* Section Styles - Resume Professional */
        .section {
            padding: 50px 60px;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .section:last-of-type {
            border-bottom: none;
        }
        
        .section-title {
            font-size: 24px;
            margin-bottom: 30px;
            color: ${theme.primaryColor};
            font-weight: 700;
            position: relative;
            padding-bottom: 12px;
            letter-spacing: -0.3px;
        }
        
        .section-title:after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 50px;
            height: 3px;
            background: ${theme.primaryColor};
            border-radius: 2px;
        }
        
        /* About Section */
        .about-content {
            font-size: 16px;
            line-height: 1.8;
            color: #4b5563;
            max-width: 900px;
        }
        
        /* Skills Section - Resume Grid */
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 12px;
        }
        
        .skill-item {
            background: ${theme.bgColor};
            padding: 14px 18px;
            border-radius: 6px;
            text-align: center;
            font-weight: 500;
            color: ${theme.primaryColor};
            border: 1px solid ${theme.accentColor}40;
            transition: all 0.2s ease;
            font-size: 14px;
        }
        
        .skill-item:hover {
            background: ${theme.primaryColor};
            color: white;
            border-color: ${theme.primaryColor};
            transform: translateY(-2px);
            box-shadow: 0 4px 12px ${theme.primaryColor}30;
        }
        
        /* Education & Experience Timeline */
        .timeline {
            display: flex;
            flex-direction: column;
            gap: 24px;
        }
        
        .timeline-item {
            background: ${theme.bgColor};
            padding: 24px;
            border-radius: 8px;
            border-left: 3px solid ${theme.primaryColor};
            transition: all 0.2s ease;
        }
        
        .timeline-item:hover {
            border-left-width: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.06);
        }
        
        .timeline-item h3 {
            color: ${theme.textColor};
            margin-bottom: 6px;
            font-size: 18px;
            font-weight: 600;
        }
        
        .timeline-item .subtitle {
            color: ${theme.primaryColor};
            margin-bottom: 6px;
            font-weight: 500;
            font-size: 15px;
        }
        
        .timeline-item .date {
            color: #9ca3af;
            font-size: 13px;
            margin-bottom: 12px;
            font-weight: 500;
        }
        
        .timeline-item .description {
            color: #6b7280;
            line-height: 1.7;
            font-size: 14px;
        }
        
        /* Projects Section */
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 24px;
        }
        
        .project-card {
            background: ${theme.bgColor};
            border-radius: 8px;
            padding: 28px;
            border: 1px solid #e5e7eb;
            transition: all 0.3s ease;
        }
        
        .project-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.08);
            border-color: ${theme.primaryColor};
        }
        
        .project-card h3 {
            color: ${theme.textColor};
            margin-bottom: 12px;
            font-size: 18px;
            font-weight: 600;
        }
        
        .project-card .description {
            color: #6b7280;
            margin-bottom: 16px;
            line-height: 1.7;
            font-size: 14px;
        }
        
        .project-tech {
            display: inline-block;
            background: ${theme.primaryColor}15;
            color: ${theme.primaryColor};
            padding: 6px 12px;
            border-radius: 4px;
            font-size: 12px;
            margin-bottom: 14px;
            font-weight: 500;
        }
        
        .project-link {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            color: ${theme.primaryColor};
            text-decoration: none;
            font-weight: 500;
            font-size: 14px;
            transition: all 0.2s ease;
        }
        
        .project-link:hover {
            gap: 8px;
            color: ${theme.secondaryColor};
        }
        
        /* Footer */
        .footer {
            background: #f9fafb;
            color: #6b7280;
            text-align: center;
            padding: 30px;
            font-size: 14px;
        }
        
        @media print {
            .container {
                box-shadow: none;
            }
            .project-card, .timeline-item {
                page-break-inside: avoid;
            }
        }
        
        @media (max-width: 768px) {
            .header {
                padding: 40px 30px;
            }
            
            .header-content {
                flex-direction: column;
                text-align: center;
            }
            
            .header h1 {
                font-size: 32px;
            }
            
            .section {
                padding: 40px 30px;
            }
            
            .contact-info {
                flex-direction: column;
                align-items: center;
                gap: 12px;
            }
            
            .skills-grid {
                grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
            }
            
            .projects-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <header class="header">
            <div class="header-content">
                ${data.photo ? `<img src="${data.photo}" alt="${data.name}" class="profile-photo">` : ''}
                <div class="header-text">
                    <h1>${data.name}</h1>
                    <p class="title">${data.title}</p>
                    <div class="contact-info">
                        ${data.email ? `<a href="mailto:${data.email}"><i class="fas fa-envelope"></i>${data.email}</a>` : ''}
                        ${data.phone ? `<a href="tel:${data.phone}"><i class="fas fa-phone"></i>${data.phone}</a>` : ''}
                        ${data.linkedin ? `<a href="${data.linkedin}" target="_blank"><i class="fab fa-linkedin"></i>LinkedIn</a>` : ''}
                        ${data.github ? `<a href="${data.github}" target="_blank"><i class="fab fa-github"></i>GitHub</a>` : ''}
                    </div>
                </div>
            </div>
        </header>
        
        <!-- About Section -->
        <section class="section">
            <h2 class="section-title">Professional Summary</h2>
            <div class="about-content">
                ${data.about}
            </div>
        </section>
        
        <!-- Skills Section -->
        ${data.skills.length > 0 ? `
        <section class="section">
            <h2 class="section-title">Core Competencies</h2>
            <div class="skills-grid">
                ${data.skills.map(skill => `
                    <div class="skill-item">${skill.trim()}</div>
                `).join('')}
            </div>
        </section>
        ` : ''}
        
        <!-- Experience Section -->
        ${data.experience.length > 0 ? `
        <section class="section">
            <h2 class="section-title">Professional Experience</h2>
            <div class="timeline">
                ${data.experience.map(exp => `
                    <div class="timeline-item">
                        <h3>${exp.position}</h3>
                        <p class="subtitle">${exp.company}</p>
                        <p class="date">${exp.duration}</p>
                        ${exp.description ? `<p class="description">${exp.description}</p>` : ''}
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}
        
        <!-- Projects Section -->
        ${data.projects.length > 0 ? `
        <section class="section">
            <h2 class="section-title">Key Projects</h2>
            <div class="projects-grid">
                ${data.projects.map(project => `
                    <div class="project-card">
                        <h3>${project.name}</h3>
                        <p class="description">${project.description}</p>
                        ${project.technologies ? `<span class="project-tech">${project.technologies}</span>` : ''}
                        ${project.link ? `<a href="${project.link}" class="project-link" target="_blank">View Project <i class="fas fa-arrow-right"></i></a>` : ''}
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
    </div>
    
    <!-- Footer -->
    <footer class="footer">
        <p>&copy; ${new Date().getFullYear()} ${data.name}. Professional Portfolio</p>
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
    const element = document.getElementById('previewContainer');
    
    if (!element || !element.innerHTML.trim()) {
        alert('Please generate a preview first!');
        return;
    }
    
    showLoading();
    
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `${portfolioData.name || 'Portfolio'}_Portfolio.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
            scale: 2,
            useCORS: true,
            logging: false
        },
        jsPDF: { 
            unit: 'in', 
            format: 'a4', 
            orientation: 'portrait' 
        }
    };
    
    html2pdf().set(opt).from(element).save().then(() => {
        hideLoading();
        showMessage('PDF downloaded successfully!', 'success');
    }).catch((error) => {
        hideLoading();
        console.error('PDF generation error:', error);
        showMessage('Error generating PDF. Please try again.', 'error');
    });
}

// Loading Functions
function showLoading() {
    document.getElementById('loadingOverlay').classList.add('active');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('active');
}

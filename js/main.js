// Main JavaScript file for the resume website

document.addEventListener('DOMContentLoaded', function() {
    // A failed request may have finished before DOMContentLoaded. Retry it only once.
    document.querySelectorAll('#workout-gallery img').forEach((image) => {
        const retry = () => {
            image.removeEventListener('error', retry);
            const url = new URL(image.src);
            url.searchParams.set('retry', '1');
            image.src = url.href;
        };
        image.addEventListener('error', retry);
        if (image.complete && image.naturalWidth === 0) retry();
    });

    // Enable swipes and keyboard navigation without starting a slideshow.
    window.bootstrap?.Carousel.getOrCreateInstance('#workout-gallery', { interval: false });

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a[href^="#"], .btn[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 56, // Adjust for navbar height
                    behavior: 'smooth'
                });
                
                const menu = document.querySelector('#navbarNav.show');
                if (menu) bootstrap.Collapse.getOrCreateInstance(menu).hide();

                // Update active navigation link
                document.querySelectorAll('.nav-link').forEach(navLink => {
                    navLink.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Load and parse resume markdown
    loadResumeMarkdown();
    
    // Highlight current section in navbar based on scroll position
    window.addEventListener('scroll', updateActiveNavLink);
});

// Function to load and parse resume markdown
function loadResumeMarkdown() {
    const fallbackMarkdown = `# Julian Welge

Spokane, WA | Open to remote, hybrid, or relocation | [509-251-0217](tel:+15092510217) | [julianwelge@gmail.com](mailto:julianwelge@gmail.com)

[LinkedIn](https://www.linkedin.com/in/julian-welge-193b44132) | [GitHub](https://github.com/julzdub) | [Portfolio](https://julzdub.github.io)

**Full Stack Engineer**

## Professional Summary

Full-stack engineer with 4+ years building operational software, APIs, and cloud integrations. I work directly with stakeholders to turn real workflows into maintainable software, from nursery inventory to customer-facing tools. I use coding agents in a review-first development workflow.

I’m currently building a Model Context Protocol (MCP) server for a customer and setting up internal AI infrastructure for my development workflow.

## Technical Skills

- **Frontend:** Angular, JavaScript/TypeScript, Ionic, HTML, CSS
- **Backend & data:** C#, .NET, REST APIs, SQL Server, PostgreSQL, Bun, Hono
- **Cloud & tools:** Azure App Service, Azure Blob Storage, Docker, Git, GitHub Copilot
- **Practices:** OAuth2, role-based access, automated testing, AI-assisted development

## Professional Experience

### Full Stack Engineer — Groundwork Systems

**March 2022 – Present** | Remote, Spokane, WA

- Built and continue to maintain an Angular operations app for a wholesale fruit-tree nursery to manage a large inventory, grower contracts, and shipping logistics.
- Connected the nursery’s operations app to its public website so the client could update Azure-hosted photos from the same workflow.
- Build REST APIs and backend services with C#/.NET and SQL. Work directly with stakeholders to define requirements, troubleshoot production issues, and iterate on features.
- Developing an OAuth2-authenticated customer portal with role-based access to orders, shipments, payments, contracts, and inventory.
- Supported deployment of a QR-based attendance and continuing education credit tracker used by about 200 attendees at agricultural training events.
- Use coding agents to help implement scoped changes, then review diffs and run checks before changes move forward.

## Education

**B.S. in Computer Science** | Eastern Washington University, 2022

## Projects

**[Manito Wellness](https://manitowellness.com/)** — A Spokane massage therapy site with service details and online booking through Acuity.

**Workout Demo App** (in development) — Coaches assign basketball drills and track player progress. Players see their workouts and instructions for each drill.

**[Shot Lab](https://wet-ball-motion.julzdub.chatgpt.site/)** — A basketball simulator that shows how release angle and backspin affect a shot.`;

    const resumeContent = document.getElementById('resume-content');
    if (resumeContent) {
        fetch('resume.md?v=skills3')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Resume markdown could not be loaded');
                }
                return response.text();
            })
            .catch(() => fallbackMarkdown)
            .then(markdown => {
                // The portfolio displays projects separately with links and screenshots.
                const [resume] = markdown.split('\n## Projects\n');
                resumeContent.innerHTML = marked.parse(resume);
                // The loaded résumé changes the position of the gallery below it.
                if (location.hash === '#projects' || location.hash === '#workout-app') {
                    document.querySelector(location.hash).scrollIntoView({ behavior: 'instant' });
                }
            });
    }
}

// Update active nav link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section-container');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = '#' + section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentSection) {
            link.classList.add('active');
        }
    });
}

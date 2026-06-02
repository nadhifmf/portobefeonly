// Hardcoded backup data for when the page is opened directly via file:// protocol
// (which blocks local AJAX requests due to browser security restrictions)
const LOCAL_FALLBACK_DATA = {
  "profile": {
    "name": "Nadhif Muhammad Fauzan",
    "title": "Backend Developer & Software Engineer",
    "bio": "Hello! I'm Nadhif Muhammad Fauzan, a Backend Developer and Software Engineer based in Jakarta.",
    "about_text": "I specialize in Python-based data processing, and I'm always eager to learn and grow. When I'm not coding, you can find me traveling or just chilling watching Anime.",
    "profile_image_url": "https://ui-avatars.com/api/?name=Nadhif+Fauzan&size=150&background=1D63ED&color=fff&rounded=true"
  },
  "projects": [
    {
      "title": "MK Hotel Kebayoran RestoApp",
      "description": "Integrated Backend for Hotel and Restaurant Order Management.",
      "content": "The backend of the MK Hotel Kebayoran RestoApp is built using Python and Django, specifically designed to handle real-time hospitality operations. I developed a high-performance order-to-kitchen pipeline using Celery and Redis to ensure immediate push notifications to the kitchen staff upon customer ordering. The system also includes a robust financial tracking module that processes transaction data into structured JSON format, enabling the generation of detailed PDF financial reports and real-time dashboard analytics.",
      "tags": [
        { "name": "Python", "icon_class": "fa-brands fa-python" },
        { "name": "Django/Python", "icon_class": "fa-solid fa-cube" },
        { "name": "Linux", "icon_class": "fa-brands fa-linux" },
        { "name": "Docker", "icon_class": "fa-brands fa-docker" },
        { "name": "Git", "icon_class": "fa-brands fa-gitlab" },
        { "name": "Redis", "icon_class": "fa fa-database" },
        { "name": "Celery", "icon_class": "fas fa-leaf" },
        { "name": "Nginx", "icon_class": "fa-solid fa-server" }
      ],
      "features": [
        { "description": "Automated Kitchen Dispatch" },
        { "description": "Financial Data Pipeline" },
        { "description": "Automated Reporting" },
        { "description": "Scalable Order Management" }
      ]
    },
    {
      "title": "E-Faskon OCR Database",
      "description": "E-Faskon OCR Database for Indonesian National Police.",
      "content": "The backend side of E-Faskon is built using Python, powered by the Guillotina framework, and utilizes PostgreSQL for structured data management. Users leverage this database to store documents that will undergo OCR processing via an API, enabling them to directly search the contents of the documents.",
      "tags": [
        { "name": "Python", "icon_class": "fa-brands fa-python" },
        { "name": "Guillotina/Python", "icon_class": "fa-solid fa-cube" },
        { "name": "Linux", "icon_class": "fa-brands fa-linux" },
        { "name": "Git", "icon_class": "fa-brands fa-gitlab" },
        { "name": "On-Premise Deployment", "icon_class": "fa-solid fa-server" }
      ],
      "features": [
        { "description": "PDF document storage" },
        { "description": "Automatic document OCR using on-premise API" },
        { "description": "PDF and content searching using OCR results" }
      ]
    },
    {
      "title": "BMKGSoftv2",
      "description": "BMKGSoft v2 Database for Indonesian Agency for Meteorological, Climatological and Geophysics.",
      "content": "BMKGSoft v2 is a software solution designed for the storage of climate, climatological, and geophysical data, which is used to process raw data into a format ready for expert analysis. The system generates weather reports by applying predefined formulas using computational libraries such as NumPy, while leveraging Matplotlib for simple visualizations and Pandas for processing input CSV data.",
      "tags": [
        { "name": "Python", "icon_class": "fa-brands fa-python" },
        { "name": "Guillotina/Python", "icon_class": "fa-solid fa-cube" },
        { "name": "Numpy and Pandas", "icon_class": "fa-solid fa-chart-bar" },
        { "name": "Javascript", "icon_class": "fa-brands fa-js" },
        { "name": "Git", "icon_class": "fa-brands fa-gitlab" },
        { "name": "Linux", "icon_class": "fa-brands fa-linux" },
        { "name": "NodeJS/Javascript", "icon_class": "fa-brands fa-node-js" }
      ],
      "features": [
        { "description": "Generating PDF Report for Weather Report" },
        { "description": "Makes Weather and Climatological Statistics" },
        { "description": "Processing raw weather data" }
      ]
    },
    {
      "title": "ODSK Regional Public Hospital Dashboard",
      "description": "ODSK Regional Public Hospital Manado Data Dashboard.",
      "content": "The database processing software for the ODSK Regional Public Hospital is built using Python Flask, enabling hospital administrators to access patient statistics based on payment methods such as BPJS (social security) or patient categories like hemodialysis treatments. This system allows hospital administrators to monitor hospital conditions without the need for manual SQL queries or reliance on Excel for data analysis.",
      "tags": [
        { "name": "Python", "icon_class": "fa-brands fa-python" },
        { "name": "Flask/Python", "icon_class": "fa-solid fa-flask" },
        { "name": "Linux", "icon_class": "fa-brands fa-linux" },
        { "name": "Docker", "icon_class": "fa-brands fa-docker" },
        { "name": "Git", "icon_class": "fa-brands fa-gitlab" }
      ],
      "features": [
        { "description": "Make SQL Query from raw database" },
        { "description": "Processing raw data to statistics" },
        { "description": "Notify user about patient growth" }
      ]
    }
  ],
  "skill_categories": [
    {
      "name": "Cloud & DevOps",
      "skills": [
        { "name": "Docker" },
        { "name": "Amazon Web Services" },
        { "name": "Google Cloud Platform" },
        { "name": "Git" },
        { "name": "Nginx" },
        { "name": "On-Premise Deployment" }
      ]
    },
    {
      "name": "Programming Languages",
      "skills": [
        { "name": "Python" },
        { "name": "C++" },
        { "name": "Javascript" },
        { "name": "Go" }
      ]
    },
    {
      "name": "Frameworks & Libraries",
      "skills": [
        { "name": "Guillotina/Python" },
        { "name": "Flask/Python" },
        { "name": "Django/Python" },
        { "name": "Arduino/C++" },
        { "name": "NodeJS/Javascript" },
        { "name": "Numpy and Pandas" }
      ]
    },
    {
      "name": "Asynchronous Processing & Caching",
      "skills": [
        { "name": "Redis" },
        { "name": "Celery" }
      ]
    },
    {
      "name": "Databases",
      "skills": [
        { "name": "PostgreSQL" },
        { "name": "MSSQL" }
      ]
    },
    {
      "name": "Infrastructure & Environment",
      "skills": [
        { "name": "Linux" },
        { "name": "Jupyter Notebook" }
      ]
    },
    {
      "name": "API Development & Testing",
      "skills": [
        { "name": "Postman" },
        { "name": "Selenium" }
      ]
    }
  ],
  "achievements": [
    { "description": "National-Scale Infrastructure: Engineered a stable backend for the Indonesian National Police, supporting high-concurrency data across 30+ provinces." },
    { "description": "Technical Leadership: Spearheaded Transfer of Technology (ToT) for Python/Guillotina, upskilling 10+ developers at the Indonesian Meteorological Agency (BMKG)." },
    { "description": "AI-Accelerated Delivery: Leveraged Gemini AI to streamline the MK Hotel RestoApp backend, completing the project significantly ahead of the scheduled deadline." },
    { "description": "Rapid Dashboard Deployment: Delivered the ODSK Hospital Web Dashboard a full one week early, ensuring early access to critical patient statistics." }
  ],
  "contacts": [
    { "label": "Learning", "value": "Langchain" },
    { "label": "Ask me about", "value": "Python" }
  ],
  "socials": [
    { "name": "LinkedIn", "url": "https://www.linkedin.com/in/nmfauzan/", "icon_class": "fa-brands fa-linkedin" },
    { "name": "GitHub", "url": "https://github.com/nadhifmf", "icon_class": "fa-brands fa-github" },
    { "name": "GitLab", "url": "https://gitlab.com/nmfauzan", "icon_class": "fa-brands fa-gitlab" },
    { "name": "Email", "url": "mailto:nadhifmmff@gmail.com", "icon_class": "fa-solid fa-envelope" }
  ]
};

document.addEventListener("DOMContentLoaded", async () => {
    // Elements
    const loader = document.getElementById("loader");
    const appContent = document.getElementById("app-content");
    const siteNav = document.getElementById("site-nav");
    const cursorGlow = document.getElementById("cursor-glow");
    const clearFilterBtn = document.getElementById("clear-filter-btn");

    // ===== Interactive Cursor Tracking =====
    if (cursorGlow) {
        document.addEventListener("mousemove", (e) => {
            // Use requestAnimationFrame for performance
            window.requestAnimationFrame(() => {
                cursorGlow.style.left = `${e.clientX}px`;
                cursorGlow.style.top = `${e.clientY}px`;
            });
        });
    }

    try {
        // Fetch API Portfolio Data with fallback to static JSON and hardcoded backup
        let response;
        let data;
        try {
            response = await fetch("/api/portfolio/data/");
            if (!response.ok) throw new Error("API responded with error status");
            data = await response.json();
        } catch (apiError) {
            console.warn("API endpoint failed, attempting fallback to static portfolio.json...", apiError);
            try {
                response = await fetch("data/portfolio.json");
                if (!response.ok) throw new Error("Fallback static file failed");
                data = await response.json();
            } catch (fallbackError) {
                console.warn("Static file fetch failed (likely due to file:// protocol security restrictions). Using embedded backup data...");
                data = LOCAL_FALLBACK_DATA;
            }
        }

        // Hide Loader smoothly
        if (loader) {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
            setTimeout(() => loader.remove(), 500);
        }

        // Display contents
        if (appContent) appContent.style.display = "flex";
        if (siteNav) siteNav.style.display = "flex";

        // ===== 1. Render Profile =====
        if (data.profile) {
            document.title = `${data.profile.name} — ${data.profile.title}`;
            const nameEl = document.getElementById("profile-name");
            const bioEl = document.getElementById("profile-bio");
            const aboutEl = document.getElementById("profile-about-text");
            const imgEl = document.getElementById("profile-image");
            const footerEl = document.getElementById("footer-text");

            if (nameEl) nameEl.textContent = data.profile.name;
            if (bioEl) bioEl.textContent = data.profile.bio;
            if (aboutEl) aboutEl.innerHTML = data.profile.about_text;
            if (imgEl) {
                imgEl.src = data.profile.profile_image_url;
                imgEl.alt = `${data.profile.name} Profile Picture`;
            }
            if (footerEl) {
                footerEl.innerHTML = `&copy; ${new Date().getFullYear()} ${data.profile.name}. Designed & built with care.`;
            }
        }

        // ===== 2. Map Tags to Projects for Filtering =====
        const tagToProjects = {}; // tag name (lowercase) -> Set of project indices
        const projectTags = {};   // project index -> Array of tag names (lowercase)

        if (data.projects) {
            data.projects.forEach((proj, idx) => {
                projectTags[idx] = proj.tags.map(t => t.name.toLowerCase());
                proj.tags.forEach(t => {
                    const key = t.name.toLowerCase();
                    if (!tagToProjects[key]) tagToProjects[key] = new Set();
                    tagToProjects[key].add(idx);
                });
            });
        }

        // ===== 3. Render Tech Stacks Categories =====
        const techstacksContainer = document.getElementById("techstacks-container");
        if (techstacksContainer && data.skill_categories) {
            data.skill_categories.forEach(cat => {
                const skillsHTML = cat.skills.map(s => {
                    const key = s.name.toLowerCase();
                    const hasProjects = tagToProjects[key] && tagToProjects[key].size > 0;
                    const clickableClass = hasProjects ? "techstack-clickable" : "";
                    const count = hasProjects ? tagToProjects[key].size : 0;
                    
                    return `
                        <span class="tag skill-tag ${clickableClass}" data-tech="${key}"
                              ${count > 0 ? `title="Used in ${count} project${count > 1 ? 's' : ''}"` : ""}>
                            ${s.name}${count > 0 ? `<span class="tag-count">${count}</span>` : ""}
                        </span>
                    `;
                }).join("");

                techstacksContainer.innerHTML += `
                    <div class="skills-group">
                        <h3>${cat.name}</h3>
                        <div class="tags-container">${skillsHTML}</div>
                    </div>
                `;
            });
        }

        // ===== 4. Render Projects Grid =====
        const projectsContainer = document.getElementById("projects-container");
        if (projectsContainer && data.projects) {
            data.projects.forEach((proj, idx) => {
                const delayClass = `delay-${(idx % 3) + 3}`;
                const tagsHTML = proj.tags.map(t => `
                    <span class="tag tech-tag project-tech-tag" data-tech="${t.name.toLowerCase()}">
                        <i class="${t.icon_class}"></i> ${t.name}
                    </span>
                `).join("");
                const featuresHTML = proj.features.map(f => `
                    <li><i class="fa-solid fa-check text-green"></i> ${f.description}</li>
                `).join("");

                projectsContainer.innerHTML += `
                    <article class="glass-panel project-card slide-up ${delayClass}" data-project-index="${idx}">
                        <div class="project-header">
                            <h3>${proj.title}</h3>
                            <p class="project-desc">${proj.description}</p>
                        </div>
                        <div class="project-body">
                            <p class="body-text">${proj.content}</p>
                            <div class="tags-container">${tagsHTML}</div>
                            <h4><i class="fa-solid fa-star text-yellow"></i> Core Features</h4>
                            <ul class="feature-list">${featuresHTML}</ul>
                        </div>
                    </article>
                `;
            });
        }

        // ===== 5. Render Achievements =====
        const achievementsContainer = document.getElementById("achievements-container");
        if (achievementsContainer && data.achievements) {
            data.achievements.forEach(ach => {
                achievementsContainer.innerHTML += `
                    <li>
                        <span class="timeline-dot" aria-hidden="true"></span>
                        <p>${ach.description}</p>
                    </li>
                `;
            });
        }

        // ===== 6. Render Contacts =====
        const contactsContainer = document.getElementById("contacts-container");
        if (contactsContainer && data.contacts) {
            data.contacts.forEach(contact => {
                contactsContainer.innerHTML += `
                    <div class="contact-item">
                        <span class="label">${contact.label}</span>
                        <span class="value">${contact.value}</span>
                    </div>
                `;
            });
        }

        // ===== 7. Render Social Connections =====
        const socialsContainer = document.getElementById("social-links-container");
        if (socialsContainer && data.socials) {
            data.socials.forEach(social => {
                socialsContainer.innerHTML += `
                    <a href="${social.url}" target="_blank" rel="noopener noreferrer" class="social-btn">
                        <i class="${social.icon_class}" aria-hidden="true"></i> ${social.name}
                    </a>
                `;
            });
        }

        // ===== 8. Project Filtering Logic =====
        let activeHighlight = null;

        function highlightProjects(techName) {
            const allCards = document.querySelectorAll(".project-card");
            const allTechTags = document.querySelectorAll(".skill-tag, .project-tech-tag");

            if (activeHighlight === techName) {
                clearHighlight();
                return;
            }

            activeHighlight = techName;
            if (clearFilterBtn) clearFilterBtn.style.display = "inline-flex";

            // Highlight matching tech tags
            allTechTags.forEach(tag => {
                tag.classList.toggle("tag-active", tag.dataset.tech === techName);
            });

            // Filter/highlight matching project cards
            allCards.forEach(card => {
                const idx = parseInt(card.dataset.projectIndex);
                const isMatch = tagToProjects[techName] && tagToProjects[techName].has(idx);
                card.classList.toggle("project-dimmed", !isMatch);
                card.classList.toggle("project-highlight", isMatch);
            });
        }

        function clearHighlight() {
            activeHighlight = null;
            if (clearFilterBtn) clearFilterBtn.style.display = "none";

            document.querySelectorAll(".project-card").forEach(card => {
                card.classList.remove("project-dimmed", "project-highlight");
            });
            document.querySelectorAll(".skill-tag, .project-tech-tag").forEach(tag => {
                tag.classList.remove("tag-active");
            });
        }

        // Click handlers on skill stacks tags
        document.querySelectorAll(".skill-tag.techstack-clickable").forEach(tag => {
            tag.addEventListener("click", () => {
                highlightProjects(tag.dataset.tech);
                // Scroll smoothly to projects section
                const projectsSection = document.getElementById("projects");
                if (projectsSection) {
                    projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            });
        });

        // Click handlers on inline project tags
        document.addEventListener("click", (e) => {
            const techTag = e.target.closest(".project-tech-tag");
            if (techTag) {
                highlightProjects(techTag.dataset.tech);
                const projectsSection = document.getElementById("projects");
                if (projectsSection) {
                    projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            }
        });

        // Clear filter button event
        if (clearFilterBtn) {
            clearFilterBtn.addEventListener("click", clearHighlight);
        }

        // ===== 9. Sticky Nav Active Section Highlighting =====
        const sections = document.querySelectorAll("section, header");
        const navLinks = document.querySelectorAll(".nav-links a");

        const observerOptions = {
            root: null,
            rootMargin: "-40% 0px -50% 0px" // Triggers when section occupies the middle of screen
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    navLinks.forEach(link => {
                        const href = link.getAttribute("href");
                        if (href === `#${id}`) {
                            link.classList.add("active");
                        } else {
                            link.classList.remove("active");
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            if (section.id) observer.observe(section);
        });

    } catch (error) {
        console.error("Error setting up portfolio page:", error);
        if (loader) {
            loader.innerHTML = `
                <div class="loader-content">
                    <i class="fa-solid fa-triangle-exclamation" style="font-size: 2.5rem; color: var(--error);"></i>
                    <span class="loader-label" style="color: var(--error);">Failed to initialize portfolio. Please reload.</span>
                </div>
            `;
        }
    }
});

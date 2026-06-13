// PORTFOLIO INTERACTION LOGIC - AWAIZ ALI KHAN

document.addEventListener("DOMContentLoaded", () => {
    // Initializing Lucide Icons
    lucide.createIcons();

    // 1. Header Scroll State
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 2. Mobile Menu Interactions
    const menuBtn = document.querySelector(".mobile-menu-btn");
    const closeBtn = document.querySelector(".mobile-close-btn");
    const mobileOverlay = document.querySelector(".mobile-nav-overlay");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    const toggleMobileMenu = () => {
        mobileOverlay.classList.toggle("active");
        document.body.style.overflow = mobileOverlay.classList.contains("active") ? "hidden" : "";
    };

    menuBtn.addEventListener("click", toggleMobileMenu);
    closeBtn.addEventListener("click", toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileOverlay.classList.remove("active");
            document.body.style.overflow = "";
        });
    });

    const typedTextSpan = document.getElementById("typed-text");
    const roles = [
        "build the best solutions for you",
        "can automate your workflows",
        "provide premium web-related work",
        "deliver smart automation architectures"
    ];
    const typingSpeed = 100;
    const erasingSpeed = 60;
    const nextRoleDelay = 2000;
    let roleIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < roles[roleIndex].length) {
            typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, nextRoleDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, typingSpeed + 500);
        }
    }

    if (typedTextSpan) {
        setTimeout(type, 1000);
    }

    // 4. Project Filters
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active from all buttons
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute("data-category");
                if (filterValue === "all" || cardCategory === filterValue) {
                    card.style.display = "flex";
                    // Animation trigger
                    card.style.opacity = "0";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";
                    }, 50);
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 5. Dynamic Project Modals Data
    const projectDetails = {
        autotestai: {
            title: "AutoTestAI",
            subtitle: "Autonomous Black-Box Testing Framework (Final Year Project)",
            badges: ["Python", "FastAPI", "Playwright", "LangChain", "RL", "Computer Vision"],
            content: `
                <div class="modal-header">
                    <h2>AutoTestAI</h2>
                    <div class="modal-tech-list">
                        <span>Python 3.12</span>
                        <span>Playwright 1.58</span>
                        <span>FastAPI</span>
                        <span>LangChain</span>
                        <span>Reinforcement Learning</span>
                        <span>Computer Vision</span>
                        <span>Streamlit Dashboard</span>
                    </div>
                </div>
                <div class="modal-section">
                    <h3>Framework Summary & Scope</h3>
                    <p>AutoTestAI is a hybrid reference framework designed to address the challenges of autonomous application testing. By combining rule-based strategies, reinforcement learning, computer vision heuristics, and LLMs, it systematically explores and maps application architectures, detects validation forms, and maintains coverage state graphs.</p>
                </div>
                <div class="modal-section">
                    <h3>Technical Deep Dive</h3>
                    <div class="arch-grid">
                        <div class="arch-card">
                            <h4>Stabilized BFS Crawling</h4>
                            <p>Incorporates Page Stabilization waits, fallback cookie/modal dismissals, and shadow DOM traversal to uncover interactive paths.</p>
                        </div>
                        <div class="arch-card">
                            <h4>Hidden State Extraction</h4>
                            <p>Interacts with tab controls, accordions, and dropdown hover elements to reveal component-level transitions.</p>
                        </div>
                        <div class="arch-card">
                            <h4>Action-Verify-Back (AVB)</h4>
                            <p>Evaluates interactions (clicks/hovers) on JS elements and records edge states in a directed interaction graph.</p>
                        </div>
                        <div class="arch-card">
                            <h4>Multimodal Input Fields Parser</h4>
                            <p>Combines DOM node parsing with deep learning Computer Vision parsing on page screenshots to detect interactive forms.</p>
                        </div>
                    </div>
                </div>
                <div class="modal-section">
                    <h3>Pipeline & Phases</h3>
                    <ul>
                        <li><strong>Phase 1 (Setup):</strong> Streamlit UI configuration, cookie-based session reuse, and credentials injection.</li>
                        <li><strong>Phase 2 (Crawling):</strong> Systematic BFS exploration mapping states to standard URLs or normalized structural HTML hashes.</li>
                        <li><strong>Phase 3 (Multi-step Wizard forms):</strong> Sequentially resolves wizard-step forms without triggering path exceptions.</li>
                        <li><strong>Phase 4 (Graph Export):</strong> Formulates structured outputs in JSON and GraphML files for external analysis.</li>
                    </ul>
                </div>
                <div class="modal-section">
                    <h3>Research Paper Abstract</h3>
                    <p><em>"Toward Intelligent Black-Box Automation for Web Application Testing: AutoTestAI is a hybrid framework designed to explore limits in fully automated black-box regression flows. It details why full web automation is unresolved due to semantic ambiguity, dynamic runtime states, and the oracle verification bottleneck."</em></p>
                </div>
            `
        },
        shopify: {
            title: "Shopify Automation",
            subtitle: "Buzzbit Workflow Orchestration Platform",
            badges: ["Next.js", "Docker", "PostgreSQL", "Node.js", "REST APIs"],
            content: `
                <div class="modal-header">
                    <h2>Shopify Automation - Buzzbit</h2>
                    <div class="modal-tech-list">
                        <span>Next.js</span>
                        <span>Node.js</span>
                        <span>PostgreSQL</span>
                        <span>Docker</span>
                        <span>REST APIs</span>
                    </div>
                </div>
                <div class="modal-section">
                    <h3>Project Overview</h3>
                    <p>Designed and deployed a full-stack automated operations platform for a live business on Shopify. It syncs real-time feeds, coordinates inventory changes, parses order completions, and initiates automated shipment schedules.</p>
                </div>
                <div class="modal-section">
                    <h3>Key Deliverables</h3>
                    <ul>
                        <li><strong>Zero Manual Triggers:</strong> Completely automated inventory imports and order routing procedures, saving the company hours of daily manual data entry.</li>
                        <li><strong>Robust Sync Engine:</strong> PostgreSQL transactional pipelines ensuring product data (prices, stock quantities) stay synchronized across supplier feeds and store frontends.</li>
                        <li><strong>Containerized Infrastructure:</strong> Encapsulated using Docker to support seamless local development environments and target cloud deployments.</li>
                    </ul>
                </div>
            `
        },
        rahgeer: {
            title: "Rahgeer Ride Sharing App",
            subtitle: "Mobile Ridesharing Application (Indrive Clone)",
            badges: ["React Native", "Node.js", "Mapbox SDK", "Express.js", "MongoDB"],
            content: `
                <div class="modal-header">
                    <h2>Rahgeer Ride Sharing App</h2>
                    <div class="modal-tech-list">
                        <span>React Native</span>
                        <span>Node.js</span>
                        <span>Mapbox SDK</span>
                        <span>Express.js</span>
                        <span>MongoDB</span>
                        <span>WebSockets</span>
                    </div>
                </div>
                <div class="modal-section">
                    <h3>Project Overview</h3>
                    <p>Developed Rahgeer, a cross-platform mobile ride-sharing app providing instantaneous ride mapping, pricing match systems, role-based client types (driver vs passenger), and real-time mapping routes.</p>
                </div>
                <div class="modal-section">
                    <h3>Core Technical Achievements</h3>
                    <ul>
                        <li><strong>Real-time Location Integration:</strong> Implemented responsive location tracking and custom path overlays utilizing Mapbox API and WebSockets.</li>
                        <li><strong>Driver Passenger Sync:</strong> Developed responsive matchmaking APIs that validate coordinates, calculate distances, and broadcast fare negotiations dynamically.</li>
                        <li><strong>Authentication & Security:</strong> Secured transactions and customer profiles with JWT-based access tokens and encryption protocols.</li>
                    </ul>
                </div>
            `
        },
        chess: {
            title: "AI-based Chess Game",
            subtitle: "Terminal-based Chess Engine",
            badges: ["C++", "Min-Max Search", "Alpha-Beta Pruning", "Data Structures"],
            content: `
                <div class="modal-header">
                    <h2>AI-based Chess Game</h2>
                    <div class="modal-tech-list">
                        <span>C++</span>
                        <span>Min-Max Search</span>
                        <span>Alpha-Beta Pruning</span>
                        <span>Game Logic Algorithms</span>
                    </div>
                </div>
                <div class="modal-section">
                    <h3>Project Overview</h3>
                    <p>A native terminal chess game and search-tree engine. Supports computer decision optimization to deliver reactive, smart game iterations.</p>
                </div>
                <div class="modal-section">
                    <h3>Engine Capabilities</h3>
                    <ul>
                        <li><strong>Alpha-Beta Pruning:</strong> Optimizes Search Trees by skipping branches that are guaranteed to yield suboptimal scores, speeding up compute times.</li>
                        <li><strong>Rules Enforcement:</strong> Perfectly tracks castling rights, pawn promotion options, and en passant exceptions.</li>
                        <li><strong>State Representation:</strong> Utilizes customized 2D vectors and heaps to evaluate coordinates and speed up heuristic checks.</li>
                    </ul>
                </div>
            `
        },
        "service-app": {
            title: "Service Provider App",
            subtitle: "Desktop Management Platform",
            badges: ["Java", "JavaFX", "MVC Pattern", "SQL Server (SSMS)", "SDA Principles"],
            content: `
                <div class="modal-header">
                    <h2>Service Provider App</h2>
                    <div class="modal-tech-list">
                        <span>Java</span>
                        <span>JavaFX</span>
                        <span>MVC Pattern</span>
                        <span>SQL Server</span>
                        <span>SDA Principles</span>
                    </div>
                </div>
                <div class="modal-section">
                    <h3>Project Overview</h3>
                    <p>A desktop application managing service offerings, orders, pricing tables, and user reviews. Built as a core showcase of Software Design & Architecture (SDA) principles.</p>
                </div>
                <div class="modal-section">
                    <h3>Design Patterns & Architecture</h3>
                    <ul>
                        <li><strong>Layered MVC Architecture:</strong> Strictly decoupled view files, controller handlers, and DB logic models to support scalability and clear separation of concerns.</li>
                        <li><strong>Modular Layouts:</strong> Structured using JavaFX layout rules, ensuring a responsive GUI.</li>
                        <li><strong>Transactional CRUD Operations:</strong> Mapped local database structures via JDBC driver transactions to manage tables, profiles, and request items.</li>
                    </ul>
                </div>
            `
        }
    };

    // Modal Controls
    const modal = document.getElementById("project-modal");
    const modalBody = modal.querySelector(".modal-body");
    const modalClose = modal.querySelector(".modal-close-btn");
    const openButtons = document.querySelectorAll(".open-modal-btn");

    const openProjectModal = (projectId) => {
        const data = projectDetails[projectId];
        if (data) {
            modalBody.innerHTML = data.content;
            modal.classList.add("active");
            document.body.style.overflow = "hidden";
            // Re-trigger icon rendering for elements inside the modal
            lucide.createIcons();
        }
    };

    const closeProjectModal = () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
        setTimeout(() => {
            modalBody.innerHTML = "";
        }, 300); // clear content after closing transition
    };

    openButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const projectId = btn.getAttribute("data-project");
            openProjectModal(projectId);
        });
    });

    modalClose.addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeProjectModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            closeProjectModal();
        }
    });

    // 6. Navigation Link Highlighting on Scroll (IntersectionObserver)
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    const observerOptions = {
        root: null,
        rootMargin: "-20% 0px -60% 0px", // triggers when section is in middle of viewport
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute("id");
                
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));

    // 7. Contact Form Simulation
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Basic values
            const name = document.getElementById("form-name").value;
            const email = document.getElementById("form-email").value;
            const message = document.getElementById("form-message").value;

            // Simple status display
            formStatus.className = "form-status";
            formStatus.textContent = "Sending message...";

            setTimeout(() => {
                formStatus.className = "form-status success";
                formStatus.innerHTML = `<i data-lucide="check-circle" style="vertical-align: middle; margin-right: 5px;"></i> Thank you, ${name}! Your message has been sent successfully.`;
                lucide.createIcons();
                contactForm.reset();
            }, 1500);
        });
    }

    // 8. 3D Card Tilt Hover Effect
    const tiltElements = document.querySelectorAll(".tilt-card, .project-card");
    
    tiltElements.forEach(element => {
        element.addEventListener("mousemove", (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate relative to element
            const y = e.clientY - rect.top;  // y coordinate relative to element
            
            const w = rect.width;
            const h = rect.height;
            
            // Calculate rotation based on cursor distance from center (Max rotation: 10 degrees)
            const rotateX = ((h / 2 - y) / (h / 2)) * 10;
            const rotateY = ((x - w / 2) / (w / 2)) * 10;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
        });
        
        element.addEventListener("mouseleave", () => {
            element.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
        });
    });
});

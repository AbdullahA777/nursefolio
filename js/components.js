
/* =================================
   NURSEFOLIO - REUSABLE COMPONENTS
================================= */

const Components = {

    navbar() {
        return `
            <nav class="navbar navbar-expand-lg navbar-dark fixed-top nurse-navbar">
                <div class="container">

                    <a class="navbar-brand fw-bold" href="#home">
                        <i class="bi bi-heart-pulse-fill text-accent"></i>
                        Nurse<span class="text-accent">folio.</span>
                    </a>

                    <button class="navbar-toggler" type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNavbar">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div class="collapse navbar-collapse" id="mainNavbar">

                        <ul class="navbar-nav ms-auto gap-lg-3">

                            <li class="nav-item">
                                <a class="nav-link active" href="#home">Home</a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="#about">About</a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="#education">Education</a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="#experience">Experience</a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="#certificates">Certificates</a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="#contact">Contact</a>
                            </li>

                        </ul>

                        <a href="#contact" class="btn btn-primary-custom ms-lg-4 nav-contact">
                            Let's Connect <i class="bi bi-arrow-up-right"></i>
                        </a>

                    </div>
                </div>
            </nav>
        `;
    },

    hero() {
        return `
            <section class="hero-section" id="home">

                <div class="hero-glow hero-glow-one"></div>
                <div class="hero-glow hero-glow-two"></div>

                <div class="container">
                    <div class="row align-items-center min-vh-100 py-5">

                        <!-- Hero Content -->
                        <div class="col-lg-7 order-2 order-lg-1">

                            <div class="hero-content" data-aos="fade-right">

                                <div class="availability-badge">
                                    <span class="status-dot"></span>
                                    ${portfolioData.education.status}
                                </div>

                                <p class="hero-greeting">
                                    HELLO, WELCOME TO MY PORTFOLIO
                                </p>

                                <h1 class="hero-title">
                                    I'm <span class="text-accent">
                                        ${portfolioData.firstName}
                                    </span>
                                    <br>
                                    ${portfolioData.title}
                                </h1>

                                <p class="hero-description">
                                    ${portfolioData.introduction}
                                </p>

                                <div class="hero-buttons">

                                    <a href="${portfolioData.resume}"
                                       class="btn btn-primary-custom"
                                       download>
                                        <i class="bi bi-download"></i>
                                        Download CV
                                    </a>

                                    <a href="#contact"
                                       class="btn btn-outline-custom">
                                        Contact Me
                                        <i class="bi bi-arrow-up-right"></i>
                                    </a>

                                </div>

                                <!-- Quick Information -->
                                <div class="hero-stats">

                                    <div class="hero-stat">
                                        <i class="bi bi-mortarboard-fill"></i>
                                        <div>
                                            <strong>BSN</strong>
                                            <span>Final Year</span>
                                        </div>
                                    </div>

                                    <div class="hero-stat">
                                        <i class="bi bi-hospital"></i>
                                        <div>
                                            <strong>Healthcare</strong>
                                            <span>Working Nurse</span>
                                        </div>
                                    </div>

                                    <div class="hero-stat">
                                        <i class="bi bi-heart-pulse"></i>
                                        <div>
                                            <strong>Patient Care</strong>
                                            <span>My Passion</span>
                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>

                        <!-- Hero Image -->
                        <div class="col-lg-5 order-1 order-lg-2 mb-5 mb-lg-0">

                            <div class="hero-image-container" data-aos="zoom-in">
                                
                                <!-- HEALTH TIP SPEECH BUBBLE -->
                                <div class="hero-health-tip"
                                    id="hero-health-tip"
                                    role="status"
                                    aria-live="polite">

                                    <div class="health-tip-heading">
                                        <i class="bi bi-heart-pulse-fill"></i>
                                        <span>Health Tip of the Day</span>
                                    </div>

                                    <h6 id="health-tip-title">Stay Healthy!</h6>

                                    <p id="health-tip-message">
                                        A little healthy habit can make a big difference.
                                    </p>

                                    <span class="health-tip-signature">
                                        A reminder from your nurse 💚
                                    </span>

                                </div>
                                <!-- END HEALTH TIP -->


                                <div class="hero-image-frame">


                                    <img
                                        src="${portfolioData.image}"
                                        alt="Professional portrait of ${portfolioData.name}"
                                        class="hero-profile-image"
                                    >

                                </div>
        
                                <!-- <div class="floating-card floating-card-top">
                                    <i class="bi bi-heart-pulse-fill"></i>
                                    <span>Care with Compassion</span>
                                </div>

                                <div class="floating-card floating-card-bottom">
                                    <i class="bi bi-mortarboard-fill"></i>
                                    <span>Future Nursing Professional</span>
                                </div>-->

                            </div>
                        </div>

                    </div>
                </div>

                <div class="hero-scroll">
                    <span>SCROLL TO EXPLORE</span>
                    <i class="bi bi-arrow-down"></i>
                </div>

            </section>
        `;
    },


    /* =================================
    ABOUT SECTION
    ================================= */

    about() {
        return `
            <section class="section-padding about-section" id="about">
                <div class="container">

                    <div class="row align-items-center g-5">

                        <!-- About Content -->
                        <div class="col-lg-6" data-aos="fade-right">

                            <span class="section-label">
                                GET TO KNOW ME
                            </span>

                            <h2 class="section-title">
                                ${portfolioData.about.heading}
                            </h2>

                            <p class="about-description">
                                ${portfolioData.about.description}
                            </p>

                            <p class="text-muted-custom mb-4">
                                ${portfolioData.about.story}
                            </p>

                            <a href="#education" class="btn btn-primary-custom">
                                Explore My Journey
                                <i class="bi bi-arrow-down-right"></i>
                            </a>

                        </div>

                        <!-- Highlights -->
                        <div class="col-lg-6" data-aos="fade-left">

                            <div class="row g-3">

                                ${portfolioData.about.highlights.map(item => `
                                    <div class="col-sm-6">

                                        <div class="custom-card about-card h-100">

                                            <div class="icon-box mb-3">
                                                <i class="bi ${item.icon}"></i>
                                            </div>

                                            <h5>${item.title}</h5>

                                            <p class="text-muted-custom mb-0">
                                                ${item.description}
                                            </p>

                                        </div>

                                    </div>
                                `).join("")}

                            </div>

                        </div>

                    </div>

                </div>
            </section>
        `;
    },

    /* =================================
    EDUCATION TIMELINE
    ================================= */

    education() {
        return `
            <section class="section-padding education-section" id="education">

                <div class="container">

                    <div class="text-center mb-5" data-aos="fade-up">

                        <span class="section-label">
                            MY ACADEMIC JOURNEY
                        </span>

                        <h2 class="section-title">
                            Education & <span class="text-accent">Growth</span>
                        </h2>

                        <p class="section-description mx-auto">
                            Every step of my nursing education has helped
                            shape my knowledge, skills and passion for healthcare.
                        </p>

                    </div>

                    <div class="timeline">

                        ${portfolioData.educationTimeline.map((item, index) => `
                            <div class="timeline-item"
                                data-aos="fade-up"
                                data-aos-delay="${index * 100}">

                                <div class="timeline-marker">
                                    <i class="bi bi-mortarboard-fill"></i>
                                </div>

                                <div class="timeline-content custom-card">

                                    <span class="timeline-year">
                                        ${item.year}
                                    </span>

                                    <h5>${item.title}</h5>

                                    <p class="timeline-institution">
                                        <i class="bi bi-building"></i>
                                        ${item.institution}
                                    </p>

                                    <p class="text-muted-custom mb-0">
                                        ${item.description}
                                    </p>

                                </div>

                            </div>
                        `).join("")}

                    </div>

                </div>

            </section>
        `;
    },

    experience() {
        return `
            <section id="experience" class="experience-section section-padding">
                <div class="container">
                    <div class="text-center mb-5" data-aos="fade-up">
                        <span class="section-label">MY JOURNEY</span>
                        <h2 class="section-title">
                            Professional <span class="text-accent">Experience</span>
                        </h2>
                        <p class="section-description mx-auto">
                            My practical journey and experience in healthcare.
                        </p>
                    </div>

                    <div class="experience-list">
                        ${portfolioData.professionalExperience.map((item, index) => `
                            <article class="experience-card custom-card"
                                data-aos="fade-up"
                                data-aos-delay="${index * 100}">

                                <div class="experience-card-header">
                                    <div>
                                        <h3>${item.role}</h3>
                                        <h4>${item.organization}</h4>
                                    </div>
                                    <span class="experience-icon">
                                        <i class="bi bi-hospital"></i>
                                    </span>
                                </div>

                                <div class="experience-meta">
                                    <span><i class="bi bi-calendar3"></i> ${item.period}</span>
                                    <span><i class="bi bi-geo-alt"></i> ${item.location}</span>
                                    <span><i class="bi bi-clock"></i> ${item.employmentType}</span>
                                </div>

                                <p class="experience-description">
                                    ${item.description}
                                </p>

                                <ul class="experience-responsibilities">
                                    ${item.responsibilities.map(task => `
                                        <li>
                                            <i class="bi bi-check-circle-fill"></i>
                                            ${task}
                                        </li>
                                    `).join("")}
                                </ul>
                            </article>
                        `).join("")}
                    </div>
                </div>
            </section>
        `;
    },

    skills() {
        return `
            <section id="skills" class="skills-section section-padding">
                <div class="container">
                    <div class="text-center mb-5" data-aos="fade-up">
                        <span class="section-label">WHAT I DO</span>
                        <h2 class="section-title">
                            My Professional <span class="text-accent">Skills</span>
                        </h2>
                        <p class="section-description mx-auto">
                            Skills and knowledge developed through nursing education
                            and practical experience.
                        </p>
                    </div>

                    <div class="row g-4">
                        ${portfolioData.skills.map((skill, index) => `
                            <div class="col-md-6 col-lg-4"
                                data-aos="fade-up"
                                data-aos-delay="${(index % 3) * 100}">

                                <div class="skill-card custom-card h-100">
                                    <div class="skill-icon">
                                        <i class="bi ${skill.icon}"></i>
                                    </div>

                                    <h3>${skill.title}</h3>
                                    <p>${skill.description}</p>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            </section>
        `;
    },

    contact() {
        const whatsappNumber = portfolioData.whatsapp.replace(/\D/g, "");

        const socialIcons = {
            linkedin: "bi-linkedin",
            instagram: "bi-instagram",
            facebook: "bi-facebook",
            github: "bi-github",
            twitter: "bi-twitter-x"
        };

        const socialLinks = Object.entries(portfolioData.socialLinks || {})
            .filter(([platform, url]) =>
                url && url !== "#" && url.trim() !== ""
            )
            .map(([platform, url]) => `
                <a href="${url}"
                class="social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="${platform}">
                    <i class="bi ${socialIcons[platform.toLowerCase()] || "bi-link-45deg"}"></i>
                </a>
            `).join("");

        return `
            <section id="contact" class="contact-section section-padding">
                <div class="container">

                    <div class="text-center mb-5" data-aos="fade-up">
                        <span class="section-label">GET IN TOUCH</span>
                        <h2 class="section-title">
                            Let's <span class="text-accent">Connect</span>
                        </h2>
                        <p class="section-description mx-auto">
                            Have a question or want to connect?
                            I'd love to hear from you.
                        </p>
                    </div>

                    <div class="row g-4 align-items-stretch">

                        <!-- CONTACT INFORMATION -->
                        <div class="col-lg-5" data-aos="fade-right">
                            <div class="contact-info-card custom-card h-100">

                                <h3>Contact Information</h3>
                                <p class="contact-info-description">
                                    Feel free to reach out through any of
                                    the following contact methods.
                                </p>

                                <a href="mailto:${portfolioData.email}"
                                class="contact-info-item">
                                    <span class="contact-icon">
                                        <i class="bi bi-envelope"></i>
                                    </span>
                                    <span>
                                        <small>Email</small>
                                        <strong>${portfolioData.email}</strong>
                                    </span>
                                </a>

                                <a href="tel:${portfolioData.phone}"
                                class="contact-info-item">
                                    <span class="contact-icon">
                                        <i class="bi bi-telephone"></i>
                                    </span>
                                    <span>
                                        <small>Phone</small>
                                        <strong>${portfolioData.phone}</strong>
                                    </span>
                                </a>

                                <div class="contact-info-item">
                                    <span class="contact-icon">
                                        <i class="bi bi-geo-alt"></i>
                                    </span>
                                    <span>
                                        <small>Location</small>
                                        <strong>${portfolioData.location}</strong>
                                    </span>
                                </div>

                                <a href="https://wa.me/${whatsappNumber}"
                                class="btn btn-primary-custom w-100 mt-4"
                                target="_blank"
                                rel="noopener noreferrer">
                                    <i class="bi bi-whatsapp me-2"></i>
                                    Chat on WhatsApp
                                </a>

                                <div class="contact-socials">
                                    <p>Connect with me</p>
                                    <div class="social-links">
                                        ${socialLinks}
                                    </div>
                                </div>

                            </div>
                        </div>

                        <!-- CONTACT FORM -->
                        <div class="col-lg-7" data-aos="fade-left">
                            <div class="contact-form-card custom-card h-100">

                                <h3>Send Me a Message</h3>
                                <p class="contact-info-description">
                                    Fill out the form and I'll be happy
                                    to hear from you.
                                </p>

                                <form id="contact-form">

                                    <div class="row g-3">

                                        <div class="col-md-6">
                                            <label for="contact-name">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                id="contact-name"
                                                name="name"
                                                class="form-control"
                                                placeholder="Enter your name"
                                                required
                                                maxlength="80">
                                        </div>

                                        <div class="col-md-6">
                                            <label for="contact-email">
                                                Your Email
                                            </label>
                                            <input
                                                type="email"
                                                id="contact-email"
                                                name="email"
                                                class="form-control"
                                                placeholder="Enter your email"
                                                required
                                                maxlength="120">
                                        </div>

                                        <div class="col-12">
                                            <label for="contact-subject">
                                                Subject
                                            </label>
                                            <input
                                                type="text"
                                                id="contact-subject"
                                                name="subject"
                                                class="form-control"
                                                placeholder="Enter subject"
                                                required
                                                maxlength="120">
                                        </div>

                                        <div class="col-12">
                                            <label for="contact-message">
                                                Your Message
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                name="message"
                                                class="form-control"
                                                rows="5"
                                                placeholder="Write your message..."
                                                required
                                                maxlength="2000"></textarea>
                                        </div>

                                        <div class="col-12">
                                            <button type="submit"
                                                class="btn btn-primary-custom w-100">
                                                <i class="bi bi-send me-2"></i>
                                                Send Message
                                            </button>
                                        </div>

                                    </div>

                                    <p id="contact-form-status"
                                    class="contact-form-status"
                                    role="status"
                                    aria-live="polite">
                                    </p>

                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        `;
    },

    certificateGallery() {
        return `
            <section id="certificates" class="certificates-section section-padding">
                <div class="container">

                    <div class="text-center mb-5" data-aos="fade-up">
                        <span class="section-label">MY ACHIEVEMENTS</span>
                        <h2 class="section-title">
                            Certificates & <span class="text-accent">Achievements</span>
                        </h2>
                        <p class="section-description mx-auto">
                            A collection of my academic achievements,
                            professional training and learning experiences.
                        </p>
                    </div>

                    <div class="row g-4">
                        ${portfolioData.certificates.map((certificate, index) => `
                            <div class="col-md-6 col-lg-4"
                                data-aos="fade-up"
                                data-aos-delay="${(index % 3) * 100}">

                                <article class="certificate-card custom-card h-100">

                                    <button
                                        type="button"
                                        class="certificate-image-button"
                                        data-certificate-image="${certificate.image}"
                                        data-certificate-title="${certificate.title}"
                                        aria-label="View ${certificate.title} certificate">

                                        <img
                                            src="${certificate.image}"
                                            alt="${certificate.title}"
                                            class="certificate-image"
                                            loading="lazy"
                                            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">

                                        <span class="certificate-placeholder">
                                            <i class="bi bi-award"></i>
                                            <span>Certificate Image</span>
                                        </span>

                                        <span class="certificate-zoom">
                                            <i class="bi bi-zoom-in"></i>
                                        </span>
                                    </button>

                                    <div class="certificate-content">

                                        <span class="certificate-category">
                                            ${certificate.category}
                                        </span>

                                        <h3>${certificate.title}</h3>

                                        <p class="certificate-issuer">
                                            <i class="bi bi-building"></i>
                                            ${certificate.issuer}
                                        </p>

                                        <p class="certificate-description">
                                            ${certificate.description}
                                        </p>

                                        <div class="certificate-date">
                                            <i class="bi bi-calendar-event"></i>
                                            ${certificate.date}
                                        </div>

                                    </div>
                                </article>

                            </div>
                        `).join("")}
                    </div>

                    <!-- CERTIFICATE IMAGE PREVIEW -->
                    <div class="modal fade"
                        id="certificateModal"
                        tabindex="-1"
                        aria-labelledby="certificateModalTitle"
                        aria-hidden="true">

                        <div class="modal-dialog modal-dialog-centered modal-xl">
                            <div class="modal-content certificate-modal-content">

                                <div class="modal-header">
                                    <h5 class="modal-title" id="certificateModalTitle">
                                        Certificate Preview
                                    </h5>

                                    <button type="button"
                                        class="btn-close btn-close-white"
                                        data-bs-dismiss="modal"
                                        aria-label="Close">
                                    </button>
                                </div>

                                <div class="modal-body text-center">
                                    <img
                                        id="certificatePreviewImage"
                                        src=""
                                        alt="Certificate preview"
                                        class="certificate-preview-image">
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </section>
        `;
    },

    studyCorner() {
        const study = portfolioData.studyCorner;

        return `
            <section id="study-corner" class="study-corner-section section-padding">
                <div class="container">

                    <!-- SECTION HEADER -->
                    <div class="text-center mb-5" data-aos="fade-up">
                        <span class="section-label">MY ACADEMIC WORLD</span>

                        <h2 class="section-title">
                            My Study <span class="text-accent">Corner</span>
                        </h2>

                        <p class="section-description mx-auto">
                            ${study.description}
                        </p>
                    </div>

                    <!-- STUDY INTRO -->
                    <div class="study-intro custom-card mb-5" data-aos="fade-up">
                        <div class="row align-items-center g-4">
                            <div class="col-lg-8">
                                <span class="study-welcome-label">
                                    <i class="bi bi-stars"></i> WELCOME TO MY LEARNING SPACE
                                </span>

                                <h3>${study.heading}</h3>

                                <p>
                                    Nursing is a continuous learning journey.
                                    This space brings together my academic
                                    subjects, learning resources and study interests.
                                </p>
                            </div>

                            <div class="col-lg-4">
                                <div class="study-stats">
                                    ${study.stats.map(stat => `
                                        <div class="study-stat">
                                            <i class="bi ${stat.icon}"></i>
                                            <div>
                                                <strong>${stat.value}</strong>
                                                <small>${stat.label}</small>
                                            </div>
                                        </div>
                                    `).join("")}
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- SUBJECTS -->
                    <div class="study-subjects mb-5">
                        <div class="section-heading-inline" data-aos="fade-up">
                            <div>
                                <span class="section-label">EXPLORE MY SUBJECTS</span>
                                <h3>BSN Study Areas</h3>
                            </div>
                            <i class="bi bi-journal-richtext"></i>
                        </div>

                        <div class="row g-4">
                            ${study.subjects.map((subject, index) => `
                                <div class="col-md-6 col-lg-4"
                                    data-aos="fade-up"
                                    data-aos-delay="${(index % 3) * 100}">

                                    <article class="study-subject-card custom-card h-100">

                                        <div class="study-subject-icon">
                                            <i class="bi ${subject.icon}"></i>
                                        </div>

                                        <h4>${subject.title}</h4>

                                        <p>${subject.description}</p>

                                        <div class="study-topic-list">
                                            ${subject.topics.map(topic => `
                                                <span>${topic}</span>
                                            `).join("")}
                                        </div>

                                    </article>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                    <!-- EXTERNAL RESOURCES -->
                    <div class="study-resources">
                        <div class="section-heading-inline" data-aos="fade-up">
                            <div>
                                <span class="section-label">LEARN & EXPLORE</span>
                                <h3>Useful Learning Resources</h3>
                            </div>
                            <i class="bi bi-link-45deg"></i>
                        </div>

                        <div class="row g-4">
                            ${study.resources.map((resource, index) => `
                                <div class="col-md-6"
                                    data-aos="fade-up"
                                    data-aos-delay="${(index % 2) * 100}">

                                    <article class="study-resource-card custom-card h-100">

                                        <div class="study-resource-icon">
                                            <i class="bi ${resource.icon}"></i>
                                        </div>

                                        <div class="study-resource-content">
                                            <span class="study-resource-type">
                                                ${resource.type}
                                            </span>

                                            <h4>${resource.title}</h4>

                                            <p>${resource.description}</p>

                                            <a href="${resource.url}"
                                                target="_blank"
                                                rel="noopener noreferrer">
                                                Explore Resource
                                                <i class="bi bi-arrow-up-right"></i>
                                            </a>
                                        </div>

                                    </article>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                </div>
            </section>
        `;
    },

    flashcards() {
        const cards = portfolioData.flashcards;

        const categories = [
            "All",
            ...new Set(cards.map(card => card.category))
        ];

        return `
            <section id="flashcards" class="flashcards-section section-padding">
                <div class="container">

                    <div class="text-center mb-5" data-aos="fade-up">
                        <span class="section-label">TEST YOUR KNOWLEDGE</span>
                        <h2 class="section-title">
                            Nursing <span class="text-accent">Flashcards</span>
                        </h2>
                        <p class="section-description mx-auto">
                            Learn nursing terminology, abbreviations
                            and essential concepts through active recall.
                        </p>
                    </div>

                    <!-- CATEGORY FILTERS -->
                    <div class="flashcard-filters"
                        id="flashcard-filters"
                        data-aos="fade-up">

                        ${categories.map((category, index) => `
                            <button
                                type="button"
                                class="flashcard-filter ${index === 0 ? "active" : ""}"
                                data-flashcard-filter="${category}">
                                ${category}
                            </button>
                        `).join("")}

                    </div>

                    <!-- FLASHCARD COUNTER -->
                    <div class="flashcard-counter">
                        <span id="flashcard-counter">Card 1 of ${cards.length}</span>
                        <span class="flashcard-counter-icon">
                            <i class="bi bi-layers"></i>
                        </span>
                    </div>

                    <!-- FLASHCARD -->
                    <div class="flashcard-stage" data-aos="zoom-in">

                        <button
                            type="button"
                            class="flashcard"
                            id="flashcard"
                            aria-pressed="false"
                            aria-label="Flip flashcard to reveal the answer">

                            <span class="flashcard-inner">

                                <span class="flashcard-face flashcard-front">
                                    <span class="flashcard-side-label">
                                        <i class="bi bi-question-circle"></i>
                                        QUESTION
                                    </span>

                                    <span class="flashcard-category"
                                        id="flashcard-category">
                                        ${cards[0]?.category || ""}
                                    </span>

                                    <span class="flashcard-question"
                                        id="flashcard-question">
                                        ${cards[0]?.question || "No flashcards available"}
                                    </span>

                                    <span class="flashcard-hint">
                                        <i class="bi bi-arrow-repeat"></i>
                                        Tap to reveal answer
                                    </span>
                                </span>

                                <span class="flashcard-face flashcard-back">
                                    <span class="flashcard-side-label">
                                        <i class="bi bi-check-circle"></i>
                                        ANSWER
                                    </span>

                                    <span class="flashcard-answer"
                                        id="flashcard-answer">
                                        ${cards[0]?.answer || ""}
                                    </span>

                                    <span class="flashcard-hint">
                                        <i class="bi bi-arrow-repeat"></i>
                                        Tap to see question
                                    </span>
                                </span>

                            </span>
                        </button>

                    </div>

                    <!-- PROGRESS -->
                    <div class="flashcard-progress">
                        <div class="flashcard-progress-track">
                            <div id="flashcard-progress-bar"
                                class="flashcard-progress-bar"
                                style="width: ${cards.length ? 100 / cards.length : 0}%">
                            </div>
                        </div>
                    </div>

                    <!-- NAVIGATION -->
                    <div class="flashcard-navigation">

                        <button type="button"
                            id="flashcard-prev"
                            class="flashcard-nav-btn"
                            disabled>
                            <i class="bi bi-arrow-left"></i>
                            Previous
                        </button>

                        <button type="button"
                            id="flashcard-next"
                            class="flashcard-nav-btn">
                            Next
                            <i class="bi bi-arrow-right"></i>
                        </button>

                    </div>

                    <p class="flashcard-footer-note">
                        <i class="bi bi-lightbulb"></i>
                        Try answering before revealing the card.
                    </p>

                </div>
            </section>
        `;
    },

    /* ==============================
    NURSING MCQ PRACTICE
    ================================ */

    mcqPractice() {
        return `
            <section id="mcq-practice" class="section-padding mcq-section">
                <div class="container">

                    <div class="section-heading text-center"
                        data-aos="fade-up">

                        <span class="section-label">
                            TEST YOUR KNOWLEDGE
                        </span>

                        <h2 class="section-title">
                            Nursing MCQ <span class="text-accent">Practice</span>
                        </h2>

                        <p class="section-description mx-auto">
                            Practice nursing concepts with interactive
                            multiple-choice questions and explanations.
                        </p>
                    </div>

                    <div class="mcq-wrapper" data-aos="fade-up">

                        <div class="mcq-topbar">
                            <div>
                                <span class="mcq-small-label">CATEGORY</span>
                                <h6 id="mcq-category">Fundamentals</h6>
                            </div>

                            <div class="text-end">
                                <span class="mcq-small-label">DIFFICULTY</span>
                                <h6 id="mcq-difficulty">Easy</h6>
                            </div>
                        </div>

                        <div class="mcq-progress-info">
                            <span id="mcq-counter">Question 1 of 10</span>
                            <span id="mcq-score">Score: 0</span>
                        </div>

                        <div class="mcq-progress-track">
                            <div id="mcq-progress-bar"
                                class="mcq-progress-bar"></div>
                        </div>

                        <div class="mcq-question-area">
                            <span class="mcq-question-label">
                                YOUR QUESTION
                            </span>

                            <h3 id="mcq-question">
                                Loading question...
                            </h3>
                        </div>

                        <div id="mcq-options"
                            class="mcq-options">

                            <!-- Options generated by JavaScript -->

                        </div>

                        <div id="mcq-feedback"
                            class="mcq-feedback"
                            aria-live="polite"
                            hidden>
                        </div>

                        <div class="mcq-actions">
                            <button id="mcq-next"
                                    class="btn btn-primary-custom"
                                    type="button"
                                    disabled>
                                Next Question
                                <i class="bi bi-arrow-right ms-2"></i>
                            </button>

                            <button id="mcq-restart"
                                    class="btn btn-outline-custom"
                                    type="button"
                                    hidden>
                                <i class="bi bi-arrow-clockwise me-2"></i>
                                Restart Quiz
                            </button>
                        </div>

                        <p class="mcq-note">
                            <i class="bi bi-info-circle me-1"></i>
                            Educational practice only. Not a substitute
                            for clinical training or institutional protocols.
                        </p>

                    </div>
                </div>
            </section>
        `;
    },

    /* ==============================
    DAILY STUDY PLANNER
    ================================ */

    studyPlanner() {
        return `
            <section id="study-planner" class="section-padding planner-section">
                <div class="container">

                    <div class="section-heading text-center"
                        data-aos="fade-up">

                        <span class="section-label">STAY ORGANIZED</span>

                        <h2 class="section-title">
                            Daily Study <span class="text-accent">Planner</span>
                        </h2>

                        <p class="section-description mx-auto">
                            Plan your study sessions, manage priorities
                            and keep track of your learning goals.
                        </p>
                    </div>

                    <div class="planner-wrapper" data-aos="fade-up">

                        <div class="planner-stats">
                            <div class="planner-stat">
                                <span>Total Tasks</span>
                                <strong id="planner-total">0</strong>
                            </div>

                            <div class="planner-stat">
                                <span>Pending</span>
                                <strong id="planner-pending">0</strong>
                            </div>

                            <div class="planner-stat">
                                <span>Completed</span>
                                <strong id="planner-completed">0</strong>
                            </div>
                        </div>

                        <div class="planner-form-card">
                            <h3 id="planner-form-heading">Add a Study Task</h3>

                            <form id="planner-form">

                                <div class="mb-3">
                                    <label for="planner-task"
                                        class="form-label">
                                        Task description
                                    </label>

                                    <input
                                        type="text"
                                        id="planner-task"
                                        class="form-control"
                                        placeholder="e.g. Revise cardiovascular system"
                                        maxlength="120"
                                        required
                                    >
                                </div>

                                <div class="row g-3">

                                    <div class="col-md-6">
                                        <label for="planner-date"
                                            class="form-label">
                                            Study date
                                        </label>

                                        <input
                                            type="date"
                                            id="planner-date"
                                            class="form-control"
                                            required
                                        >
                                    </div>

                                    <div class="col-md-6">
                                        <label for="planner-priority"
                                            class="form-label">
                                            Priority
                                        </label>

                                        <select
                                            id="planner-priority"
                                            class="form-select"
                                            required
                                        >
                                            <option value="Low">Low</option>
                                            <option value="Medium" selected>
                                                Medium
                                            </option>
                                            <option value="High">High</option>
                                        </select>
                                    </div>

                                </div>

                                <div class="planner-form-actions">

                                    <button type="submit"
                                            id="planner-submit"
                                            class="btn btn-primary-custom">
                                        <i class="bi bi-plus-lg me-2"></i>
                                        Add Task
                                    </button>

                                    <button type="button"
                                            id="planner-cancel-edit"
                                            class="btn btn-outline-custom"
                                            hidden>
                                        Cancel Edit
                                    </button>

                                </div>

                            </form>
                        </div>

                        <div class="planner-list-header">
                            <div>
                                <h3>My Study Tasks</h3>
                                <p>Keep making progress, one task at a time.</p>
                            </div>

                            <div class="planner-filters"
                                id="planner-filters">

                                <button type="button"
                                        class="planner-filter active"
                                        data-filter="all">
                                    All
                                </button>

                                <button type="button"
                                        class="planner-filter"
                                        data-filter="pending">
                                    Pending
                                </button>

                                <button type="button"
                                        class="planner-filter"
                                        data-filter="completed">
                                    Completed
                                </button>

                            </div>
                        </div>

                        <div id="planner-task-list"
                            class="planner-task-list"
                            aria-live="polite">
                        </div>

                        <p class="planner-storage-note">
                            <i class="bi bi-shield-check me-1"></i>
                            Your tasks are saved locally in this browser.
                        </p>

                    </div>
                </div>
            </section>
        `;
    },

    footer() {
        return `
            <footer>
                <div class="container text-center">
                    <p class="mb-1">
                        © ${new Date().getFullYear()}
                        Nursefolio. All rights reserved.
                    </p>
                    <small>Beyond the Uniform. Driven by Care.</small>
                </div>
            </footer>
        `;
    }



    
};

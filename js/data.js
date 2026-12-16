
/* =================================
   NURSEFOLIO - WEBSITE DATA
================================= */

const portfolioData = {

    name: "Aroosa Latif",

    firstName: "Aroosa",

    title: "BSN Student & Professional Nurse",

    tagline: "Beyond the Uniform",

    introduction:
        "Dedicated nursing professional and final-year BSN student passionate about compassionate patient care, continuous learning, and making a difference in healthcare.",

    email: "aroosalatif@gmail.com",

    phone: "+92 332 6629948",

    whatsapp: "+92 332 6629948",

    location: "Dera Ghazi Khan, Pakistan",

    image: "assets/images/nurse-profile1.jpg",

    resume: "assets/documents/resume.pdf",

    education: {
        degree: "Bachelor of Science in Nursing",
        status: "Final Year Student",
        institution: "Medical College, DG Khan",
        graduation: "2027"
    },

    experience: {
        position: "Staff Nurse",
        organization: "DG Hospital",
        duration: "1 Year"
    },

    socialLinks: {
        linkedin: "https://www.linkedin.com/in/aroosa-latif",
        instagram: "https://www.instagram.com/aroosa_latif",
        facebook: "https://www.facebook.com/aroosa.latif"
    },

    /* ABOUT SECTION */

    about: {
        heading: "A Little About Me",

        description: "I am a dedicated nursing professional currently completing my Bachelor of Science in Nursing (BSN), while gaining valuable practical experience through my hospital role.",

        story: "My journey in nursing is driven by compassion, responsibility, continuous learning and a commitment to delivering quality patient care. I believe nursing is not just a profession, but a responsibility to make a meaningful difference in people's lives.",

        highlights: [
            {
                icon: "bi-mortarboard-fill",
                title: "BSN Student",
                description: "Currently in my final year."
            },
            {
                icon: "bi-hospital",
                title: "Working Nurse",
                description: "Gaining practical hospital experience."
            },
            {
                icon: "bi-heart-pulse",
                title: "Patient Care",
                description: "Focused on compassionate care."
            },
            {
                icon: "bi-book-half",
                title: "Lifelong Learner",
                description: "Committed to professional development."
            }
        ]
    },

    /* EDUCATION SECTION */

    educationTimeline: [
        {
            year: "2023",
            title: "Started BSN Journey",
            institution: "Your University",
            description: "Began the Bachelor of Science in Nursing program and started building a strong foundation in nursing."
        },
        {
            year: "2024",
            title: "Academic Development",
            institution: "Your University",
            description: "Developed knowledge of nursing fundamentals, anatomy, physiology and patient care."
        },
        {
            year: "2025",
            title: "Clinical Learning",
            institution: "Your University",
            description: "Continued academic studies and developed practical clinical knowledge through nursing education."
        },
        {
            year: "2026",
            title: "Final Year BSN",
            institution: "Your University",
            description: "Currently completing the final stage of the BSN program while working as a nurse."
        }
    ],


    /* PROFESSIONAL EXPERIENCE */
    professionalExperience: [
        {
            role: "Staff Nurse",
            organization: "Your Hospital Name",
            period: "2025 – Present",
            location: "Your City",
            employmentType: "Full Time",
            description: "Working as a nurse while continuing my BSN education.",
            responsibilities: [
                "Supporting patient care under appropriate clinical supervision.",
                "Maintaining accurate patient documentation.",
                "Collaborating with healthcare team members."
            ]
        }
    ],

    /* NURSING & PROFESSIONAL SKILLS */
    skills: [
        {
            icon: "bi-heart-pulse",
            title: "Patient Care",
            description: "Providing compassionate and patient-focused care."
        },
        {
            icon: "bi-clipboard2-pulse",
            title: "Patient Assessment",
            description: "Clinical observation and patient assessment."
        },
        {
            icon: "bi-file-earmark-medical",
            title: "Documentation",
            description: "Maintaining clear and organized patient records."
        },
        {
            icon: "bi-people",
            title: "Teamwork",
            description: "Working collaboratively with healthcare professionals."
        },
        {
            icon: "bi-shield-check",
            title: "Patient Safety",
            description: "Following applicable safety and infection-control procedures."
        },
        {
            icon: "bi-book",
            title: "Continuous Learning",
            description: "Developing nursing knowledge and professional skills."
        }
    ],


    /* CERTIFICATES & ACHIEVEMENTS */
    certificates: [
        {
            title: "Nursing Certificate",
            issuer: "Your Institution",
            date: "2025",
            category: "Academic",
            image: "assets/images/certificates/nursing-certificate.jpg",
            description: "Academic nursing achievement."
        },
        {
            title: "First Aid Training",
            issuer: "Training Organization",
            date: "2025",
            category: "Training",
            image: "assets/images/certificates/first-aid-certificate.jpg",
            description: "Certificate for completing first aid training."
        },
        {
            title: "Healthcare Workshop",
            issuer: "Workshop Organization",
            date: "2026",
            category: "Workshop",
            image: "assets/images/certificates/workshop-certificate.jpg",
            description: "Participation in a healthcare learning workshop."
        }
    ],

    /* MY STUDY CORNER */
    studyCorner: {
        heading: "My Learning Space",
        description: "A dedicated space for my BSN studies, nursing knowledge, academic resources and continuous professional development.",

        stats: [
            { icon: "bi-mortarboard", value: "BSN", label: "Degree Program" },
            { icon: "bi-journal-bookmark", value: "06+", label: "Study Areas" },
            { icon: "bi-lightbulb", value: "Always", label: "Learning Mindset" }
        ],

        subjects: [
            {
                icon: "bi-person-arms-up",
                title: "Anatomy & Physiology",
                description: "Explore the structure and functions of the human body.",
                topics: ["Body Systems", "Human Anatomy", "Physiological Functions"]
            },
            {
                icon: "bi-capsule",
                title: "Pharmacology",
                description: "Study medication classes, actions and safety principles.",
                topics: ["Drug Classifications", "Drug Actions", "Medication Safety"]
            },
            {
                icon: "bi-hospital",
                title: "Medical-Surgical Nursing",
                description: "Learn nursing care concepts for medical and surgical conditions.",
                topics: ["Patient Assessment", "Nursing Interventions", "Clinical Care"]
            },
            {
                icon: "bi-globe",
                title: "Community Health",
                description: "Explore public health, prevention and community-based care.",
                topics: ["Health Promotion", "Disease Prevention", "Community Assessment"]
            },
            {
                icon: "bi-activity",
                title: "Fundamentals of Nursing",
                description: "Build a strong foundation in essential nursing principles.",
                topics: ["Basic Nursing Care", "Patient Safety", "Nursing Process"]
            },
            {
                icon: "bi-heart-pulse",
                title: "Maternal & Child Health",
                description: "Explore maternal, newborn and child health education.",
                topics: ["Maternal Care", "Newborn Care", "Child Health"]
            }
        ],

        resources: [
            {
                icon: "bi-book",
                title: "OpenStax Anatomy & Physiology",
                description: "An open educational textbook for anatomy and physiology.",
                type: "Free Textbook",
                url: "https://openstax.org/details/books/anatomy-and-physiology-2e"
            },
            {
                icon: "bi-journal-medical",
                title: "NCBI Bookshelf",
                description: "Access biomedical books and educational references.",
                type: "Reference Library",
                url: "https://www.ncbi.nlm.nih.gov/books/"
            },
            {
                icon: "bi-globe",
                title: "World Health Organization",
                description: "Explore global health information and educational publications.",
                type: "Health Resource",
                url: "https://www.who.int/"
            },
            {
                icon: "bi-search",
                title: "PubMed",
                description: "Search biomedical literature and nursing-related research.",
                type: "Research Database",
                url: "https://pubmed.ncbi.nlm.nih.gov/"
            }
        ]
    },

    /* NURSING FLASHCARDS */
    flashcards: [
        {
            category: "Terminology",
            question: "What does Tachycardia mean?",
            answer: "An abnormally fast heart rate. In adults, commonly defined as over 100 beats per minute at rest."
        },
        {
            category: "Terminology",
            question: "What does Bradycardia mean?",
            answer: "A slower-than-normal heart rate. In adults, commonly defined as below 60 beats per minute."
        },
        {
            category: "Terminology",
            question: "What is Dyspnea?",
            answer: "Difficulty or discomfort when breathing, often described as shortness of breath."
        },
        {
            category: "Terminology",
            question: "What is Edema?",
            answer: "Swelling caused by excess fluid accumulating in body tissues."
        },
        {
            category: "Abbreviations",
            question: "What does BP stand for?",
            answer: "Blood Pressure."
        },
        {
            category: "Abbreviations",
            question: "What does HR stand for?",
            answer: "Heart Rate."
        },
        {
            category: "Abbreviations",
            question: "What does RR stand for?",
            answer: "Respiratory Rate."
        },
        {
            category: "Abbreviations",
            question: "What does SpO₂ represent?",
            answer: "Peripheral oxygen saturation, estimated using a pulse oximeter."
        },
        {
            category: "Nursing Concepts",
            question: "What are the five steps of the nursing process?",
            answer: "Assessment, Diagnosis, Planning, Implementation and Evaluation (ADPIE)."
        },
        {
            category: "Nursing Concepts",
            question: "What is aseptic technique?",
            answer: "Practices used to reduce contamination by microorganisms and maintain a clean or sterile field."
        },
        {
            category: "Nursing Concepts",
            question: "What is patient advocacy?",
            answer: "Supporting and protecting a patient's rights, preferences, dignity and informed decisions."
        },
        {
            category: "Nursing Concepts",
            question: "What are vital signs?",
            answer: "Common measurements include temperature, pulse, respiratory rate and blood pressure. Oxygen saturation is also frequently monitored."
        }
    ],

        
    /* ==============================
    NURSING MCQ QUESTIONS
    ================================ */

    mcqQuestions: [
        {
            category: "Fundamentals",
            difficulty: "Easy",
            question: "What is the first step of the nursing process?",
            options: [
                "Planning",
                "Assessment",
                "Implementation",
                "Evaluation"
            ],
            correctAnswer: 1,
            explanation: "Assessment is the first step. The nurse collects relevant patient information before identifying nursing problems and planning care."
        },
        {
            category: "Fundamentals",
            difficulty: "Easy",
            question: "Which of the following is commonly considered a vital sign?",
            options: [
                "Height",
                "Weight",
                "Respiratory rate",
                "Blood group"
            ],
            correctAnswer: 2,
            explanation: "Respiratory rate is a vital sign. Commonly monitored vital signs include temperature, pulse, respiratory rate and blood pressure."
        },
        {
            category: "Infection Control",
            difficulty: "Easy",
            question: "What is the most important routine practice for reducing the spread of infection?",
            options: [
                "Hand hygiene",
                "Wearing a uniform",
                "Keeping windows closed",
                "Avoiding documentation"
            ],
            correctAnswer: 0,
            explanation: "Proper hand hygiene is a key infection prevention measure. Follow the recommended hand hygiene procedure and your healthcare facility's policy."
        },
        {
            category: "Anatomy",
            difficulty: "Easy",
            question: "Which organ pumps blood throughout the body?",
            options: [
                "Liver",
                "Lungs",
                "Kidneys",
                "Heart"
            ],
            correctAnswer: 3,
            explanation: "The heart is a muscular organ that pumps blood through the pulmonary and systemic circulatory systems."
        },
        {
            category: "Anatomy",
            difficulty: "Medium",
            question: "What is the primary functional unit of the kidney?",
            options: [
                "Neuron",
                "Nephron",
                "Alveolus",
                "Osteon"
            ],
            correctAnswer: 1,
            explanation: "The nephron is the structural and functional unit of the kidney. It filters blood and helps form urine."
        },
        {
            category: "Pharmacology",
            difficulty: "Easy",
            question: "Which abbreviation commonly means 'by mouth'?",
            options: [
                "IM",
                "IV",
                "PO",
                "SC"
            ],
            correctAnswer: 2,
            explanation: "PO comes from the Latin 'per os' and means by mouth. Always follow approved medication terminology and local safety policies."
        },
        {
            category: "Medical-Surgical",
            difficulty: "Medium",
            question: "Which instrument is commonly used to measure blood pressure?",
            options: [
                "Stethoscope only",
                "Sphygmomanometer",
                "Thermometer",
                "Pulse oximeter"
            ],
            correctAnswer: 1,
            explanation: "A sphygmomanometer is used to measure blood pressure. It may be manual or automated."
        },
        {
            category: "Infection Control",
            difficulty: "Medium",
            question: "What does PPE stand for in healthcare?",
            options: [
                "Patient Protection Equipment",
                "Personal Prevention Examination",
                "Personal Protective Equipment",
                "Professional Practice Evaluation"
            ],
            correctAnswer: 2,
            explanation: "PPE stands for Personal Protective Equipment. Examples include gloves, gowns, masks and eye protection, selected according to exposure risk."
        },
        {
            category: "Fundamentals",
            difficulty: "Medium",
            question: "Which action supports patient confidentiality?",
            options: [
                "Discussing patient details in public",
                "Sharing records with friends",
                "Leaving patient files unattended",
                "Sharing information only with authorized people involved in care"
            ],
            correctAnswer: 3,
            explanation: "Patient information should be accessed and shared only for authorized purposes, in line with privacy laws and facility policies."
        },
        {
            category: "Anatomy",
            difficulty: "Medium",
            question: "Which part of the blood is primarily responsible for oxygen transport?",
            options: [
                "Red blood cells",
                "Platelets",
                "Plasma proteins",
                "White blood cells"
            ],
            correctAnswer: 0,
            explanation: "Red blood cells contain hemoglobin, which carries most of the oxygen in the blood."
        }
    ],

    /* ==============================
    HEALTH TIPS OF THE DAY
    ================================ */

    healthTips: [
        {
            title: "Stay Hydrated",
            message: "Drink water regularly throughout the day. Your body needs it to function well."
        },
        {
            title: "Wash Your Hands",
            message: "Clean your hands regularly, especially before eating and after using the restroom."
        },
        {
            title: "Get Enough Sleep",
            message: "Aim for a consistent sleep routine. Good sleep supports your overall health."
        },
        {
            title: "Eat a Balanced Diet",
            message: "Include fruits, vegetables, whole grains and protein in your daily meals."
        },
        {
            title: "Keep Moving",
            message: "Take short movement breaks and aim for regular physical activity suited to your abilities."
        },
        {
            title: "Protect Your Skin",
            message: "Use suitable sun protection and avoid prolonged exposure to strong sunlight."
        },
        {
            title: "Care for Your Mental Health",
            message: "Make time to relax, connect with others and seek support when you need it."
        },
        {
            title: "Practice Good Hygiene",
            message: "Keep your personal items clean and avoid sharing items like towels and toothbrushes."
        },
        {
            title: "Don't Ignore Checkups",
            message: "Follow recommended health screenings and consult a qualified professional about health concerns."
        },
        {
            title: "Take a Breathing Break",
            message: "Pause for a moment, relax your shoulders and take a few slow, comfortable breaths."
        }
    ],


};


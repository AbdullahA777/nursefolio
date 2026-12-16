
/* =================================
   NURSEFOLIO - MAIN APPLICATION
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const app = document.getElementById("app");

    // Render website components
    app.innerHTML = `
        ${Components.navbar()}

        <main id="main-content">
            ${Components.hero()}
            ${Components.about()}
            ${Components.education()}
            ${Components.studyPlanner()}
            ${Components.flashcards()}
            ${Components.studyCorner()}
            ${Components.experience()}
            ${Components.skills()}
            ${Components.contact()}
        </main>

        ${Components.footer()}
    `;

    // Initialize AOS
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 800,
            once: true,
            offset: 80
        });
    }

    // Profile image fallback
    const profileImage = document.querySelector(".hero-profile-image");

    if (profileImage) {
        const placeholder = document.querySelector(".image-placeholder");

        const showPlaceholder = () => {
            profileImage.style.display = "none";
            placeholder.style.display = "flex";
        };

        profileImage.addEventListener("error", showPlaceholder);

        if (profileImage.complete && profileImage.naturalWidth === 0) {
            showPlaceholder();
        } else if (profileImage.complete && profileImage.naturalWidth > 0) {
            placeholder.style.display = "none";
        }
    }


/* ==============================
   HERO HEALTH TIP ROTATION
================================ */

const healthTipBox = document.getElementById("hero-health-tip");

if (healthTipBox) {

    const tips = portfolioData.healthTips || [];

    const titleElement = document.getElementById("health-tip-title");
    const messageElement = document.getElementById("health-tip-message");

    let currentTipIndex = -1;

    function showHealthTip() {

        if (!tips.length) return;

        let nextIndex;

        if (tips.length === 1) {
            nextIndex = 0;
        } else {
            do {
                nextIndex = Math.floor(Math.random() * tips.length);
            } while (nextIndex === currentTipIndex);
        }

        currentTipIndex = nextIndex;

        const tip = tips[currentTipIndex];

        healthTipBox.classList.add("tip-changing");

        window.setTimeout(() => {

            titleElement.textContent = tip.title;
            messageElement.textContent = tip.message;

            healthTipBox.classList.remove("tip-changing");

        }, 750);
    }

    // Show a random tip immediately.
    showHealthTip();

    // Rotate the tip every 8 seconds.
    if (tips.length > 1) {
        window.setInterval(showHealthTip, 10000);
    }
}


    // Mobile navigation close
    document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {

        link.addEventListener("click", () => {

            const navbar = document.getElementById("mainNavbar");

            if (navbar.classList.contains("show")) {
                bootstrap.Collapse
                    .getOrCreateInstance(navbar)
                    .hide();
            }

        });

    });

    // Navbar scroll effect
    window.addEventListener("scroll", () => {

        const navbar = document.querySelector(".nurse-navbar");

        navbar.classList.toggle("navbar-scrolled", window.scrollY > 30);

    });

    console.log("Nursefolio initialized successfully!");


    /* CONTACT FORM */
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const subject = document.getElementById("contact-subject").value.trim();
            const message = document.getElementById("contact-message").value.trim();

            const status = document.getElementById("contact-form-status");

            if (!name || !email || !subject || !message) {
                status.textContent = "Please complete all fields.";
                return;
            }

            const emailSubject = encodeURIComponent(subject);

            const emailBody = encodeURIComponent(
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}`
            );

            const mailtoLink =
                `mailto:${portfolioData.email}?subject=${emailSubject}&body=${emailBody}`;

            status.textContent =
                "Opening your email application. Please send the prepared email there.";

            window.location.href = mailtoLink;
        });
    }


    /* CERTIFICATE IMAGE PREVIEW */
    const certificateModalElement =
        document.getElementById("certificateModal");

    if (certificateModalElement) {
        const certificateModal =
            new bootstrap.Modal(certificateModalElement);

        document.addEventListener("click", function (event) {
            const button = event.target.closest(
                ".certificate-image-button"
            );

            if (!button) return;

            const image = button.dataset.certificateImage;
            const title = button.dataset.certificateTitle;

            const previewImage = document.getElementById(
                "certificatePreviewImage"
            );

            const previewTitle = document.getElementById(
                "certificateModalTitle"
            );

            previewImage.src = image;
            previewImage.alt = title;
            previewTitle.textContent = title;

            certificateModal.show();
        });

        certificateModalElement.addEventListener(
            "hidden.bs.modal",
            function () {
                document.getElementById(
                    "certificatePreviewImage"
                ).src = "";
            }
        );
    }

    /* ==============================
    NURSING FLASHCARDS
    ================================ */

    const flashcardElement = document.getElementById("flashcard");

    if (flashcardElement) {

        const allCards = portfolioData.flashcards || [];
        let activeCards = [...allCards];
        let currentCardIndex = 0;

        const questionElement =
            document.getElementById("flashcard-question");

        const answerElement =
            document.getElementById("flashcard-answer");

        const categoryElement =
            document.getElementById("flashcard-category");

        const counterElement =
            document.getElementById("flashcard-counter");

        const progressElement =
            document.getElementById("flashcard-progress-bar");

        const previousButton =
            document.getElementById("flashcard-prev");

        const nextButton =
            document.getElementById("flashcard-next");

        const filterContainer =
            document.getElementById("flashcard-filters");

        function renderFlashcard() {

            const total = activeCards.length;

            if (!total) {
                questionElement.textContent =
                    "No flashcards available in this category.";

                answerElement.textContent = "";
                categoryElement.textContent = "No cards";

                counterElement.textContent = "0 cards";

                progressElement.style.width = "0%";

                previousButton.disabled = true;
                nextButton.disabled = true;

                return;
            }

            const card = activeCards[currentCardIndex];

            flashcardElement.classList.remove("flipped");
            flashcardElement.setAttribute("aria-pressed", "false");

            questionElement.textContent = card.question;
            answerElement.textContent = card.answer;
            categoryElement.textContent = card.category;

            counterElement.textContent =
                `Card ${currentCardIndex + 1} of ${total}`;

            progressElement.style.width =
                `${((currentCardIndex + 1) / total) * 100}%`;

            previousButton.disabled = currentCardIndex === 0;
            nextButton.disabled = currentCardIndex === total - 1;
        }

        /* FLIP CARD */
        flashcardElement.addEventListener("click", function () {

            if (!activeCards.length) return;

            this.classList.toggle("flipped");

            const flipped = this.classList.contains("flipped");

            this.setAttribute("aria-pressed", String(flipped));

            this.setAttribute(
                "aria-label",
                flipped
                    ? "Answer displayed. Tap to see question."
                    : "Question displayed. Tap to reveal answer."
            );
        });

        /* NEXT CARD */
        nextButton.addEventListener("click", function () {

            if (currentCardIndex < activeCards.length - 1) {
                currentCardIndex++;
                renderFlashcard();
            }
        });

        /* PREVIOUS CARD */
        previousButton.addEventListener("click", function () {

            if (currentCardIndex > 0) {
                currentCardIndex--;
                renderFlashcard();
            }
        });

        /* CATEGORY FILTER */
        filterContainer.addEventListener("click", function (event) {

            const button = event.target.closest(
                "[data-flashcard-filter]"
            );

            if (!button) return;

            const selectedCategory =
                button.dataset.flashcardFilter;

            activeCards = selectedCategory === "All"
                ? [...allCards]
                : allCards.filter(
                    card => card.category === selectedCategory
                );

            currentCardIndex = 0;

            filterContainer
                .querySelectorAll(".flashcard-filter")
                .forEach(filter => {
                    filter.classList.toggle(
                        "active",
                        filter === button
                    );
                });

            renderFlashcard();
        });

        renderFlashcard();
    }


/* ==============================
   NURSING MCQ QUIZ LOGIC
================================ */

// const mcqOptionsContainer = document.getElementById("mcq-options");

// if (mcqOptionsContainer) {

//     const questions = portfolioData.mcqQuestions || [];

//     const categoryElement = document.getElementById("mcq-category");
//     const difficultyElement = document.getElementById("mcq-difficulty");
//     const counterElement = document.getElementById("mcq-counter");
//     const scoreElement = document.getElementById("mcq-score");
//     const progressElement = document.getElementById("mcq-progress-bar");
//     const questionElement = document.getElementById("mcq-question");
//     const feedbackElement = document.getElementById("mcq-feedback");
//     const nextButton = document.getElementById("mcq-next");
//     const restartButton = document.getElementById("mcq-restart");

//     let currentQuestionIndex = 0;
//     let score = 0;
//     let answered = false;

//     function renderQuestion() {

//         if (!questions.length) {
//             questionElement.textContent =
//                 "No quiz questions are available yet.";

//             counterElement.textContent = "0 questions";
//             scoreElement.textContent = "Score: 0";
//             nextButton.disabled = true;

//             return;
//         }

//         const question = questions[currentQuestionIndex];

//         answered = false;

//         categoryElement.textContent = question.category;
//         difficultyElement.textContent = question.difficulty;

//         counterElement.textContent =
//             `Question ${currentQuestionIndex + 1} of ${questions.length}`;

//         scoreElement.textContent = `Score: ${score}`;

//         progressElement.style.width =
//             `${(currentQuestionIndex / questions.length) * 100}%`;

//         questionElement.textContent = question.question;

//         mcqOptionsContainer.replaceChildren();

//         feedbackElement.hidden = true;
//         feedbackElement.textContent = "";
//         feedbackElement.className = "mcq-feedback";

//         nextButton.disabled = true;
//         nextButton.hidden = false;
//         nextButton.innerHTML =
//             'Next Question <i class="bi bi-arrow-right ms-2"></i>';

//         restartButton.hidden = true;

//         question.options.forEach((option, index) => {

//             const button = document.createElement("button");

//             button.type = "button";
//             button.className = "mcq-option";
//             button.dataset.optionIndex = index;

//             const letter = document.createElement("span");
//             letter.className = "mcq-option-letter";
//             letter.textContent = String.fromCharCode(65 + index);

//             const text = document.createElement("span");
//             text.className = "mcq-option-text";
//             text.textContent = option;

//             const icon = document.createElement("i");
//             icon.className = "bi mcq-option-icon";

//             button.append(letter, text, icon);

//             button.addEventListener("click", () => {
//                 checkAnswer(index);
//             });

//             mcqOptionsContainer.appendChild(button);
//         });
//     }

//     function checkAnswer(selectedIndex) {

//         if (answered) return;

//         answered = true;

//         const question = questions[currentQuestionIndex];
//         const optionButtons =
//             mcqOptionsContainer.querySelectorAll(".mcq-option");

//         const isCorrect = selectedIndex === question.correctAnswer;

//         if (isCorrect) {
//             score++;
//         }

//         optionButtons.forEach((button, index) => {

//             button.disabled = true;

//             const icon = button.querySelector(".mcq-option-icon");

//             if (index === question.correctAnswer) {
//                 button.classList.add("correct");
//                 icon.classList.add("bi-check-circle-fill");
//             } else if (index === selectedIndex) {
//                 button.classList.add("incorrect");
//                 icon.classList.add("bi-x-circle-fill");
//             }
//         });

//         feedbackElement.hidden = false;

//         feedbackElement.className = isCorrect
//             ? "mcq-feedback correct-feedback"
//             : "mcq-feedback incorrect-feedback";

//         const feedbackTitle = document.createElement("strong");
//         feedbackTitle.textContent = isCorrect
//             ? "Correct answer!"
//             : "Not quite!";

//         const feedbackText = document.createElement("p");
//         feedbackText.textContent = question.explanation;

//         feedbackElement.replaceChildren(feedbackTitle, feedbackText);

//         scoreElement.textContent = `Score: ${score}`;

//         nextButton.disabled = false;

//         if (currentQuestionIndex === questions.length - 1) {
//             nextButton.innerHTML =
//                 'View Results <i class="bi bi-trophy ms-2"></i>';
//         }
//     }

//     function showResults() {

//         questionElement.textContent = "Quiz Completed!";

//         categoryElement.textContent = "Your Result";
//         difficultyElement.textContent = "Well done!";

//         counterElement.textContent = "All questions completed";

//         progressElement.style.width = "100%";

//         mcqOptionsContainer.replaceChildren();

//         feedbackElement.hidden = false;
//         feedbackElement.className = "mcq-feedback result-feedback";

//         const percentage = Math.round(
//             (score / questions.length) * 100
//         );

//         const resultTitle = document.createElement("strong");
//         resultTitle.textContent = `You scored ${score} out of ${questions.length}`;

//         const resultText = document.createElement("p");
//         resultText.textContent = `Your result: ${percentage}%. ${
//             percentage >= 80
//                 ? "Excellent work! Keep learning."
//                 : percentage >= 50
//                     ? "Good effort! Keep practicing."
//                     : "Keep studying and try again."
//         }`;

//         feedbackElement.replaceChildren(resultTitle, resultText);

//         nextButton.hidden = true;
//         restartButton.hidden = false;

//         scoreElement.textContent = `Final Score: ${score}`;
//     }

//     nextButton.addEventListener("click", () => {

//         if (!answered) return;

//         if (currentQuestionIndex < questions.length - 1) {
//             currentQuestionIndex++;
//             renderQuestion();
//         } else {
//             showResults();
//         }
//     });

//     restartButton.addEventListener("click", () => {

//         currentQuestionIndex = 0;
//         score = 0;
//         answered = false;

//         renderQuestion();
//     });

//     renderQuestion();
// }


/* ==============================
   DAILY STUDY PLANNER LOGIC
================================ */

const plannerForm = document.getElementById("planner-form");

if (plannerForm) {

    const STORAGE_KEY = "nursefolio_study_tasks";

    const taskInput = document.getElementById("planner-task");
    const dateInput = document.getElementById("planner-date");
    const priorityInput = document.getElementById("planner-priority");

    const taskList = document.getElementById("planner-task-list");

    const totalElement = document.getElementById("planner-total");
    const pendingElement = document.getElementById("planner-pending");
    const completedElement = document.getElementById("planner-completed");

    const submitButton = document.getElementById("planner-submit");
    const cancelEditButton = document.getElementById("planner-cancel-edit");
    const formHeading = document.getElementById("planner-form-heading");
    const filterContainer = document.getElementById("planner-filters");

    let tasks = [];
    let activeFilter = "all";
    let editingTaskId = null;

    // Load saved tasks safely
    try {
        const savedTasks = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        tasks = Array.isArray(savedTasks)
            ? savedTasks.filter(task =>
                task &&
                typeof task.id === "string" &&
                typeof task.title === "string" &&
                typeof task.date === "string" &&
                ["Low", "Medium", "High"].includes(task.priority) &&
                typeof task.completed === "boolean"
            )
            : [];

    } catch (error) {
        console.error("Could not load study planner tasks:", error);
        tasks = [];
    }

    function saveTasks() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(tasks)
            );
            return true;
        } catch (error) {
            console.error("Could not save study planner tasks:", error);
            alert("Your browser could not save the tasks. Check browser storage settings.");
            return false;
        }
    }

    function getLocalDate() {
        const now = new Date();
        const offset = now.getTimezoneOffset();
        return new Date(now.getTime() - offset * 60000)
            .toISOString()
            .slice(0, 10);
    }

    dateInput.value = getLocalDate();

    function createTaskElement(task) {

        const card = document.createElement("article");
        card.className = `planner-task-card ${task.completed ? "is-completed" : ""}`;

        const main = document.createElement("div");
        main.className = "planner-task-main";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "planner-task-checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute(
            "aria-label",
            `Mark ${task.title} as ${task.completed ? "pending" : "completed"}`
        );
        checkbox.dataset.action = "toggle";
        checkbox.dataset.id = task.id;

        const details = document.createElement("div");
        details.className = "planner-task-details";

        const title = document.createElement("h4");
        title.textContent = task.title;

        const meta = document.createElement("div");
        meta.className = "planner-task-meta";

        const date = document.createElement("span");
        date.innerHTML = '<i class="bi bi-calendar3"></i> ';
        date.append(document.createTextNode(task.date));

        const priority = document.createElement("span");
        priority.className =
            `planner-priority priority-${task.priority.toLowerCase()}`;
        priority.textContent = `${task.priority} Priority`;

        meta.append(date, priority);
        details.append(title, meta);
        main.append(checkbox, details);

        const actions = document.createElement("div");
        actions.className = "planner-task-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "planner-icon-btn";
        editButton.dataset.action = "edit";
        editButton.dataset.id = task.id;
        editButton.setAttribute("aria-label", "Edit task");
        editButton.innerHTML = '<i class="bi bi-pencil"></i>';

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "planner-icon-btn delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;
        deleteButton.setAttribute("aria-label", "Delete task");
        deleteButton.innerHTML = '<i class="bi bi-trash3"></i>';

        actions.append(editButton, deleteButton);
        card.append(main, actions);

        return card;
    }

    function renderTasks() {

        totalElement.textContent = tasks.length;

        pendingElement.textContent =
            tasks.filter(task => !task.completed).length;

        completedElement.textContent =
            tasks.filter(task => task.completed).length;

        const filteredTasks = tasks.filter(task => {

            if (activeFilter === "pending") {
                return !task.completed;
            }

            if (activeFilter === "completed") {
                return task.completed;
            }

            return true;
        });

        taskList.replaceChildren();

        if (!filteredTasks.length) {

            const empty = document.createElement("div");
            empty.className = "planner-empty";

            const icon = document.createElement("i");
            icon.className = "bi bi-journal-check";

            const message = document.createElement("p");
            message.textContent = activeFilter === "all"
                ? "No study tasks yet. Add your first task above!"
                : `No ${activeFilter} tasks found.`;

            empty.append(icon, message);
            taskList.appendChild(empty);

            return;
        }

        filteredTasks.forEach(task => {
            taskList.appendChild(createTaskElement(task));
        });
    }

    function resetForm() {
        plannerForm.reset();

        dateInput.value = getLocalDate();
        priorityInput.value = "Medium";

        editingTaskId = null;

        formHeading.textContent = "Add a Study Task";
        submitButton.innerHTML =
            '<i class="bi bi-plus-lg me-2"></i> Add Task';

        cancelEditButton.hidden = true;
    }

    plannerForm.addEventListener("submit", event => {

        event.preventDefault();

        const title = taskInput.value.trim();
        const date = dateInput.value;
        const priority = priorityInput.value;

        if (!title || !date) return;

        if (editingTaskId) {

            const task = tasks.find(item => item.id === editingTaskId);

            if (task) {
                task.title = title;
                task.date = date;
                task.priority = priority;
            }

        } else {

            const id = (
                window.crypto &&
                typeof window.crypto.randomUUID === "function"
            )
                ? window.crypto.randomUUID()
                : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

            tasks.unshift({
                id,
                title,
                date,
                priority,
                completed: false
            });
        }

        if (!saveTasks()) return;

        resetForm();
        renderTasks();
    });

    taskList.addEventListener("click", event => {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const { action, id } = button.dataset;

        const task = tasks.find(item => item.id === id);

        if (!task) return;

        if (action === "edit") {

            editingTaskId = id;

            taskInput.value = task.title;
            dateInput.value = task.date;
            priorityInput.value = task.priority;

            formHeading.textContent = "Edit Study Task";

            submitButton.innerHTML =
                '<i class="bi bi-check-lg me-2"></i> Update Task';

            cancelEditButton.hidden = false;

            taskInput.focus();

            document.getElementById("study-planner")
                .scrollIntoView({ behavior: "smooth" });
        }

        if (action === "delete") {

            const confirmed = confirm(
                "Are you sure you want to delete this study task?"
            );

            if (!confirmed) return;

            tasks = tasks.filter(item => item.id !== id);

            if (editingTaskId === id) {
                resetForm();
            }

            if (saveTasks()) {
                renderTasks();
            }
        }
    });

    taskList.addEventListener("change", event => {

        const checkbox = event.target.closest(
            '[data-action="toggle"]'
        );

        if (!checkbox) return;

        const task = tasks.find(
            item => item.id === checkbox.dataset.id
        );

        if (!task) return;

        task.completed = checkbox.checked;

        if (saveTasks()) {
            renderTasks();
        } else {
            checkbox.checked = !task.completed;
        }
    });

    filterContainer.addEventListener("click", event => {

        const button = event.target.closest("[data-filter]");

        if (!button) return;

        activeFilter = button.dataset.filter;

        filterContainer
            .querySelectorAll(".planner-filter")
            .forEach(filter => {
                filter.classList.toggle(
                    "active",
                    filter === button
                );
            });

        renderTasks();
    });

    cancelEditButton.addEventListener("click", resetForm);

    renderTasks();
}

});


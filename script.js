const profile = {
    name: "Zelalem",
    intro: "I enjoy learning, creating, and building digital experiences that solve real problems.",
    about: "I am passionate about information technology, user-friendly design, and software development."
};

const skills = [
    { title: "HTML", description: "Creating accessible web page structures." },
    { title: "CSS", description: "Designing responsive and modern layouts." },
    { title: "JavaScript", description: "Making websites interactive." },
    { title: "C++", description: "Programming and problem solving." },
    { title: "OOP", description: "Classes, objects, inheritance, and polymorphism." }
];

const projects = [
    {
        title: "Student Registration System",
        description: "A web application for registering student information.",
        github: "https://github.com/zelalemmelkie23-alt"
    },
    {
        title: "Calculator",
        description: "A simple calculator created with HTML, CSS, and JavaScript.",
        github: "https://github.com/zelalemmelkie23-alt"
    },
    {
        title: "School Management System",
        description: "A responsive portal for educational data management.",
        github: "https://github.com/zelalemmelkie23-alt/School_Management_System"
    }
];

document.getElementById("homeName").textContent = `Hello, I'm ${profile.name}`;
document.getElementById("homeTitle").textContent = profile.intro;
document.getElementById("aboutContent").innerHTML = `
    <p>${profile.about}</p>
    <br>
    <p>I am building my skills step by step with a focus on becoming a professional developer.</p>
`;

document.getElementById("skillsList").innerHTML = skills.map(skill => `
    <article class="skill">
        <h3>${skill.title}</h3>
        <p>${skill.description}</p>
    </article>
`).join("");

document.getElementById("projectsList").innerHTML = projects.map(project => `
    <article class="project">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-actions">
            <a href="${project.github}" class="project-button" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
    </article>
`).join("");

function sendMessage(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const messageText = document.getElementById("messageText").value.trim();
    const messageBox = document.getElementById("message");

    if (!name || !email || !phone || !messageText) {
        messageBox.textContent = "Please complete all fields.";
        return;
    }

    if (!/^[A-Za-z\s]+$/.test(name)) {
        messageBox.textContent = "Please enter a valid name using letters only.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        messageBox.textContent = "Please enter a valid email address.";
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        messageBox.textContent = "Please enter exactly 10 digits for your phone number.";
        return;
    }

    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${messageText}`
    );
    const mailtoLink = `mailto:zelalemmelkie23@gmail.com?subject=${subject}&body=${body}`;

    document.getElementById("contactForm").reset();
    messageBox.innerHTML = `Thank you, ${name}! <a href="${mailtoLink}">Open your email app to send the message</a>.`;
    window.location.href = mailtoLink;
}

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", sendMessage);

contactForm.querySelectorAll("input, textarea").forEach(field => {
    field.addEventListener("input", () => {
        document.getElementById("message").textContent = "";
    });
});

window.sendMessage = sendMessage;

const themeToggle = document.getElementById("themeToggle");
const savedTheme = window.localStorage.getItem("portfolio-theme");
const prefersDarkTheme = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme || (prefersDarkTheme ? "dark" : "light");

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
}

applyTheme(initialTheme);

themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    window.localStorage.setItem("portfolio-theme", nextTheme);
});

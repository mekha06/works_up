let currentCategory = "";
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 🔑 API KEYS
const NEWS_API_KEY = "9ce9f3dad2d946509fe7d9744a563a3a";
const GEMINI_API_KEY = "AIzaSyARutFbX3PTxee0fO_dqVRyhu3Mj9aDqFQ";

// 🚀 On Load
window.onload = () => {
    showFact();
    displayTasks();
    requestNotificationPermission();
    fetchInternships();
};

// 🧠 AI Technical Fact
async function showFact() {
    const popup = document.getElementById("factPopup");

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: "Give one short, interesting technical fact related to computer science."
                        }]
                    }]
                })
            }
        );

        const data = await response.json();
        popup.innerText = data.candidates[0].content.parts[0].text;
    } catch {
        popup.innerText = "Did you know? The first computer bug was an actual moth 🦋";
    }

    popup.style.display = "block";
}

// 📌 Set Category
function setCategory(category) {
    currentCategory = category;
    document.getElementById("categoryTitle").innerText = `Add ${category}`;
}

// ➕ Add Task
function addTask() {
    const name = document.getElementById("taskName").value;
    const dueDate = document.getElementById("dueDate").value;

    if (!name || !dueDate || !currentCategory) {
        alert("Please fill all fields!");
        return;
    }

    const task = { name, dueDate, category: currentCategory };
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("taskName").value = "";
    document.getElementById("dueDate").value = "";

    displayTasks();
}

// 📋 Display Tasks
function displayTasks() {
    const container = document.getElementById("taskContainer");
    container.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerText = `${task.category}: ${task.name} (Due: ${task.dueDate})`;
        container.appendChild(li);
        scheduleNotification(task);
    });
}

// 🔔 Notifications
function requestNotificationPermission() {
    if (Notification.permission !== "granted") {
        Notification.requestPermission();
    }
}

function scheduleNotification(task) {
    const today = new Date().toDateString();
    const due = new Date(task.dueDate);
    const twoDaysBefore = new Date(due);
    twoDaysBefore.setDate(due.getDate() - 2);

    if (today === twoDaysBefore.toDateString()) {
        notify(`${task.name} is due in 2 days!`);
    }

    if (today === due.toDateString()) {
        notify(`Today is the deadline for ${task.name}!`);
    }
}

function notify(message) {
    if (Notification.permission === "granted") {
        new Notification("Academic Planner", { body: message });
    }
}

// 📰 Internship & Workshop News (AI-assisted filtering)
async function fetchInternships() {
    const url = `https://newsapi.org/v2/everything?q=internship OR workshop OR hackathon AND technology&language=en&sortBy=publishedAt&apiKey=${NEWS_API_KEY}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        const list = document.getElementById("newsList");
        list.innerHTML = "";

        data.articles.slice(0, 5).forEach(article => {
            const li = document.createElement("li");
            li.innerHTML = `<strong>${article.title}</strong><br>
                            <small>${article.source.name}</small>`;
            list.appendChild(li);
        });

    } catch {
        document.getElementById("newsList").innerText =
            "Unable to fetch updates at the moment.";
    }
}

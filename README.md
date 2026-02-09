# Academic Planner & Smart Reminder Web App

A clean, student-focused web application to manage academic tasks, receive smart deadline reminders, explore ongoing internships and workshops, and get a fresh AI-generated technical fact every time you open the app.

---

## Features

### Academic Task Management

* Separate categories for:

  * Assignments
  * Classworks
  * Seminars
  * Test Papers
  * Exams
  * Project Work
* Simple task input with due dates
* Persistent storage using LocalStorage

### Smart Notifications

* Browser notifications:

  * 2 days before deadline
  * On the day of submission
* Helps prevent missed academic deadlines

### AI-Powered Technical Facts

* Uses Gemini AI to generate:

  * Short
  * Interesting
  * Technical facts
* New fact appears every time the site loads

### Internship & Workshop Updates

* Fetches real-time data using News API
* Displays ongoing:

  * Internships
  * Workshops
  * Hackathons
  * Technical training programs
* Focuses on reputed tech companies and organizations

### User Interface

* Minimal, non-cluttered design
* Pastel color palette for a calm experience
* Simple, readable fonts
* Beginner-friendly navigation

---

## Tech Stack

* HTML – Structure
* CSS – Styling (Pastel UI)
* JavaScript – Logic & Interactivity
* Browser Notification API – Reminders
* LocalStorage – Data persistence
* Gemini AI API – Technical facts
* News API – Internship & workshop updates

---

## Project Structure

```
academic-planner/
│
├── index.html
├── style.css
└── script.js
```

---

## How to Run the Project

### Option 1: Using Python (Recommended)

```bash
python -m http.server 5500
```

Open in browser:

```
http://localhost:5500
```

### Option 2: Using VS Code Live Server

* Install Live Server extension
* Open project folder in VS Code
* Right-click index.html → Open with Live Server

---

## API Keys Setup

### News API

1. Visit [https://newsapi.org](https://newsapi.org)
2. Create a free account
3. Copy API key
4. Paste in script.js:

```javascript
const NEWS_API_KEY = "YOUR_NEWS_API_KEY";
```

### Gemini AI API

1. Visit Google AI Studio
2. Generate Gemini API key
3. Paste in script.js:

```javascript
const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY";
```

Note: API keys are exposed only for prototyping. In production, they should be secured using a backend server.

---

## Testing the Application

* Add tasks using any category
* Set due date as today or 2 days ahead to test notifications
* Refresh page to see new AI-generated technical fact
* Scroll down to view internship and workshop updates

---

## Academic Use Case

This project is suitable for:

* College mini-projects
* Hackathons
* Portfolio projects
* Web development demonstrations

---

## Future Enhancements

* User authentication and cloud sync
* Calendar view
* Mobile responsive layout
* AI-based task prioritization
* Push notifications (background)
* Deployment using Netlify or Vercel

---

## Conclusion

The Academic Planner is designed to reduce student stress by combining structured planning, intelligent reminders, real-time career updates, and AI-driven learning elements, all wrapped in a calm and intuitive interface.

Built for students. Designed for productivity.

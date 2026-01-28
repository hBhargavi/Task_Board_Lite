
# 🗂️ Task_Board_Lite

**Task_Board_Lite** is a full-stack task management application that allows users to manage tasks efficiently using a Kanban-style board.
It supports user login, task creation, updates, deletion, search, filtering, and due-date tracking with a clean dashboard UI.

---

## 🚀 Features

### 🔐 Authentication

* Simple username-based login
* User dashboard with task statistics
* Logout functionality

### 📋 Task Management

* Create, update, and delete tasks
* Task status columns:

  * **To Do**
  * **In Progress**
  * **Done**
* Priority levels:

  * LOW
  * MEDIUM
  * HIGH

### 🔍 Search & Filter

* Search tasks by **title** or **description**
* Filter tasks by:

  * Priority
  * Status

### 📅 Due Date Handling

* Assign due dates to tasks
* Overdue tasks highlighted in **red**
* Tasks due today highlighted separately

### 📊 Dashboard

* Total tasks count
* Completed tasks count
* Pending tasks count

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* JavaScript (ES6)
* CSS
* Axios

### Backend

* Java
* Spring Boot
* REST APIs
* Maven

### Database

* H2 Database

---

## 📂 Project Structure

```
Task_Board_Lite/
│
├── backend/
│   ├── src/main/java/com/taskboard/backend
│   │   ├── controller
│   │   ├── model
│   │   └── BackendApplication.java
│   ├── src/main/resources
│   │   └── application.properties
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   ├── assets
│   │   └── App.jsx
│   ├── index.html
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 🔹 Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend will run on:

```
http://localhost:2608
```

---

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## 🔗 API Endpoints (Sample)

| Method | Endpoint    | Description       |
| ------ | ----------- | ----------------- |
| GET    | /tasks      | Get all tasks     |
| POST   | /tasks      | Create a new task |
| PUT    | /tasks/{id} | Update a task     |
| DELETE | /tasks/{id} | Delete a task     |

---



## 🎯 Learning Outcomes

* Full-stack application development
* REST API integration with React
* State management in React
* Git & GitHub workflow
* Real-world task board logic

---

## 👩‍💻 Author

**Bhargavi D**
Final Year B.Tech (CSE)
Java Full Stack Developer | Spring Boot | React

GitHub: [https://github.com/hBhargavi](https://github.com/hBhargavi)

---

## ⭐ Future Enhancements


* JWT authentication
* Role-based access
* Database with MYSQL
* Deployment (AWS / Render)

---

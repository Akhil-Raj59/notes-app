

---

```
# Notes App – Full Stack (Next.js & MongoDB)

This is a simple full-stack Notes application developed as part of a Web Development Internship assignment.  
The application allows users to create, view, update, and delete notes with automatic timestamp generation.

---

## Features

- Create a new note with title and content
- View a list of all notes
- Edit existing notes
- Delete notes
- Automatically stores creation timestamp
- Clean and responsive UI using Tailwind CSS

---

## Tech Stack

- **Frontend:** Next.js (App Router)
- **Backend:** Next.js API Routes
- **Database:** MongoDB (Mongoose)
- **Styling:** Tailwind CSS

---

## Functional Requirements Implemented

- Create a new note  
- View list of notes  
- Edit an existing note  
- Delete a note  

All required functionalities have been implemented as per the assignment instructions.

---



## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/notes-app.git
cd notes-app-nextjs-mongodb
````

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Environment Variables

Create a `.env.local` file in the root directory and add:

```env
MONGODB_URI=your_mongodb_connection_string
```

---

### 4. Run the application

```bash
npm run dev
```

Open your browser and navigate to:

```
http://localhost:3000
```

---

## API Endpoints

* **GET** `/api/notes` – Fetch all notes
* **POST** `/api/notes` – Create a new note
* **PUT** `/api/notes` – Update an existing note
* **DELETE** `/api/notes` – Delete a note

---

## Notes

* This project demonstrates basic CRUD operations using a modern full-stack framework.
* MongoDB Atlas is used for database hosting.
* Environment variables are excluded from version control for security.

---

## Author

**Akhil Raj**
Web Development Intern Applicant

````

---

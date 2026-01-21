# 🎓 Student Assessment / Result Management System

A full-stack web application to manage student assessment records.  
The system allows users to add, update, view, and delete student information using a clean dashboard interface.

---

## 🚀 Features

- Add new student records
- Update existing student details
- Delete student records
- View all students in a dashboard table
- Display "No records found" when database is empty
- Reusable form for both Add and Update operations
- Frontend and backend validation
- Clean and responsive user interface

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Axios
- HTML5
- CSS3

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic

---

## ⚙️ Backend Setup
1. Navigate to backend directory
cd backend

2. Create Virtual Environment
python -m venv venv

3. Activate virtual environment
venv\Scripts\activate

4. Install dependencies
pip install -r requirements.txt

5. Run backend Server
uvicorn main:app --reload

BAckend will run at : 
http://127.0.0.1:8000

💻 Frontend Setup
1.Navigate to frontend directory
cd frontend

2.Install dependencies
npm install

3.Start frontend server
npm run dev

Frontend will run at:
http://localhost:5173

🔗 API Endpoints
| Method | Endpoint         | Description        |
| ------ | ---------------- | ------------------ |
| GET    | `/students`      | Fetch all students |
| POST   | `/students`      | Add new student    |
| PUT    | `/students/{id}` | Update student     |
| DELETE | `/students/{id}` | Delete student     |


🧠 Application Flow
- Dashboard displays all student records in a table
- If no students exist, a "No records found" message is shown
- "Add Student" button navigates to the student form
- Same form is used for both adding and updating students
- After successful operation, user is redirected back to the dashboard
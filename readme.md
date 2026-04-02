# 💰 Expense Tracker (Full Stack Application)

##  Overview

This is a full-stack Expense Tracker application built using:

* **Backend:** Flask (Python)
* **Frontend:** React
* **Database:** SQLite (Relational DB)

The application allows users to manage daily expenses and view summarized insights.

---

## Features

* ✅ Add new expenses
* ✅ View all expenses
* ✅ Delete expenses
* ✅ Monthly expense summary
* ✅ Category-wise tracking (extensible)

---

## Architecture

```
React (Frontend)
      ↓
Flask REST API (Backend)
      ↓
SQLite Database
```

* **Frontend** communicates with backend via REST APIs using Axios
* **Backend** handles business logic and validation
* **Database** stores structured expense data

---

## 📁 Project Structure

```
expense-tracker/
│
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── extensions.py
│   ├── models.py
│   ├── schemas.py
│   ├── routes/
│   │    └── expense_routes.py
│   ├── requirements.txt
│
├── frontend/
│   ├── public/
│   │    └── index.html
│   ├── src/
│   │    ├── App.js
│   │    ├── App.css
│   │    ├── api.js
│   │    ├── index.js
│   │    └── components/
│   │         ├── ExpenseForm.js
│   │         ├── ExpenseList.js
│   │         └── Summary.js
│   ├── package.json
│
└── README.md
```

---

## Setup Instructions

### 🔹 Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # (Windows)
pip install -r requirements.txt
python app.py
```

Backend will run on:

```
http://localhost:5000
```

---

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend will run on:

```
http://localhost:3000
```

---

##  API Endpoints

| Method | Endpoint              | Description      |
| ------ | --------------------- | ---------------- |
| GET    | /api/expenses         | Get all expenses |
| POST   | /api/expenses         | Add expense      |
| DELETE | /api/expenses/:id     | Delete expense   |
| GET    | /api/expenses/summary | Get summary      |

---

##  Key Technical Decisions

* Used **Flask Blueprints** for modular routing
* Used **SQLAlchemy ORM** to avoid raw SQL complexity
* Used **Marshmallow** for serialization and validation
* Used **Axios** for clean API communication
* Used **component-based React structure** for scalability

---

## Interface Safety & Validation

* Backend validates required fields (title, amount)
* Prevents invalid database entries
* Uses schema-based serialization

---

## Change Resilience

* Modular backend structure ensures minimal impact when adding features
* Components are isolated in frontend
* Easy to extend with authentication or filters

---

##  Testing (Future Work)

* Add unit tests using `pytest`
* Add frontend tests using `Jest`

---

##  Observability

* Errors are returned with meaningful messages
* API responses are structured and predictable

---

## AI Usage

AI tools were used to:

* Generate initial boilerplate code
* Suggest architecture improvements
* Refactor for readability and simplicity

All generated code was manually reviewed and validated.

---

## Known Limitations

* No authentication system
* SQLite not suitable for large-scale production
* UI is minimal and can be enhanced

---

## Future Improvements

* Add JWT authentication
* Add charts (analytics dashboard)
* Add filters (date, category)
* Add pagination
* Deploy using Docker / cloud

---

## Notes

* `.env`, `node_modules`, and database files are excluded using `.gitignore`
* Project is designed for clarity, simplicity, and scalability

---

## Walkthrough

A 10–15 minute walkthrough video explains:

* Architecture
* Code structure
* Technical decisions
* AI usage
* Risks and extensions

---

## Submission

Email: [assessments@bettrsw.com](mailto:assessments@bettrsw.com)
Subject format:

```
{{fullstack developer}} - {{Ritika}} - Assessment
```

---

## Author

Ritika Kumari

---

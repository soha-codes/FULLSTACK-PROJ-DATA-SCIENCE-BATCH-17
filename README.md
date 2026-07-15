# 💰 Expense Tracker — Batch 17

A full-stack Expense Tracker web app. Users can record daily expenses with a category and amount, view all expenses in a table, edit them, delete them, filter by category, and see the total spend.

## Team (Batch 17)
- Y. Keerthana
- N. Sharanya
- MD. Soha
- B. Anjusri
- V.LaxmiPriya

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React (Vite) + Tailwind CSS + Axios |
| Backend | Java 17 + Spring Boot 3 |
| Database | MySQL |
| Build tool | Maven (backend), npm (frontend) |

## Features
- Add an expense (title, amount, category, date, note)
- View all expenses in a table
- Edit an expense
- Delete an expense
- Filter expenses by category
- See total amount spent

## Project Structure
```
expense-tracker/
├── backend/     -> Spring Boot REST API
├── frontend/    -> React app
└── README.md
```

## Prerequisites
Install these before running the project:
- Java JDK 17+
- Maven (or use the included `mvnw` wrapper if you add one)
- Node.js 18+ and npm
- MySQL Server (running locally on port 3306)

## Setup & Run

### 1. Database
Nothing to create manually — the backend is configured with `createDatabaseIfNotExist=true`, so MySQL will create the `expense_tracker_db` database automatically the first time you run it. You just need MySQL server running.

Open `backend/src/main/resources/application.properties` and update:
```
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```
with your actual MySQL username/password.

### 2. Backend (Spring Boot)
```bash
cd backend
mvn spring-boot:run
```
This starts the API at `http://localhost:8080`.

Test it works by visiting: `http://localhost:8080/api/expenses` (should return `[]` initially).

### 3. Frontend (React)
Open a **new terminal**:
```bash
cd frontend
npm install
npm run dev
```
This starts the app at `http://localhost:5173`.

Open that URL in your browser to use the app.

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Get all expenses |
| GET | `/api/expenses?category=Food` | Filter by category |
| GET | `/api/expenses/{id}` | Get one expense |
| GET | `/api/expenses/search?title=coffee` | Search by title |
| GET | `/api/expenses/total` | Get total amount spent |
| POST | `/api/expenses` | Add a new expense |
| PUT | `/api/expenses/{id}` | Update an expense |
| DELETE | `/api/expenses/{id}` | Delete an expense |

## Screenshots
_Add screenshots here after running the app._

## Future Improvements
- Monthly/weekly spend charts
- User authentication (per-user expenses)
- Export to CSV/PDF

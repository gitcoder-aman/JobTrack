# JobTrack

JobTrack is a MERN-stack application for organizing job applications in one dashboard. It connects a React and Vite frontend to an Express API backed by MongoDB and Mongoose.

## Problem statement and solution

Job searches can involve many companies, roles, dates, and follow-ups. JobTrack keeps application details and status in one place, with search and status filtering to make the list easier to manage.

## Key features

- View application totals and counts by status.
- Create, view, update, and delete job applications.
- Search by company name or job title.
- Filter applications by status.
- See loading, empty, and error states.
- Track company, role, location, status, applied date, job link, and notes.

## Technologies used

- **Frontend:** React and Vite
- **Backend:** Node.js and Express.js
- **Database:** MongoDB and Mongoose
- **Development:** Nodemon

## System architecture

```mermaid
flowchart LR
    User[User] --> UI[React dashboard]
    UI --> Service[Frontend API service]
    Service -->|JSON over HTTP| API[Express API]
    API --> Routes[Application routes]
    Routes --> Controller[Application controller]
    Controller --> Model[Mongoose Application model]
    Model --> DB[(MongoDB)]
```

The frontend service calls the Express API. Routes dispatch requests to controller functions, which use the Mongoose model to read and write application records.

## Project folder structure

```text
JobTrack/
├── client/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       ├── main.jsx
│       ├── components/
│       │   ├── ApplicationForm.jsx
│       │   ├── ApplicationTable.jsx
│       │   ├── ApplicationToolbar.jsx
│       │   ├── ConfirmDialog.jsx
│       │   ├── DashboardHeader.jsx
│       │   ├── FeedbackState.jsx
│       │   ├── StatCard.jsx
│       │   └── StatsGrid.jsx
│       └── services/
│           └── applicationApi.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── index.js
│   └── package.json
└── README.md
```

Local environment files and installed dependencies are not shown.

## MongoDB schema

The `Application` model uses a Mongoose schema with timestamps:

| Field | Type | Rules |
|---|---|---|
| `companyName` | String | Required, trimmed |
| `jobTitle` | String | Required, trimmed |
| `location` | String | Optional, trimmed |
| `status` | String | One of `Applied`, `Interview`, `Selected`, or `Rejected`; defaults to `Applied` |
| `appliedDate` | Date | Defaults to the current date |
| `jobLink` | String | Optional, trimmed |
| `notes` | String | Optional, trimmed |
| `createdAt` | Date | Added by Mongoose timestamps |
| `updatedAt` | Date | Added by Mongoose timestamps |

## REST API documentation

The backend defaults to `http://localhost:5000`. Application endpoints are mounted under `/api/applications`.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Report API and MongoDB connection status |
| `GET` | `/api/applications` | List applications |
| `GET` | `/api/applications/:id` | Get one application |
| `POST` | `/api/applications` | Create an application |
| `PUT` | `/api/applications/:id` | Update supplied application fields |
| `DELETE` | `/api/applications/:id` | Delete an application |

Successful application responses contain `success`, `message`, and `data`. List responses return an array in `data`; single-record responses return one application.

Common status codes are:

- `200` for successful reads, updates, and deletes.
- `201` for application creation.
- `400` for invalid input or IDs.
- `404` when an application does not exist.
- `500` for unexpected server errors.

## Installation and setup

### Prerequisites

- Node.js compatible with Vite 8: Node.js `20.19+` or `22.12+`
- npm
- A MongoDB instance, such as a local MongoDB server or MongoDB Atlas

### Install dependencies

Run these commands from the repository root:

```sh
npm install --prefix server
npm install --prefix client
```

## Environment variable configuration

Create `server/.env` from the safe example:

```sh
# macOS/Linux
cp server/.env.example server/.env
```

```powershell
# Windows PowerShell
Copy-Item server\.env.example server\.env
```

Set `MONGODB_URI` in `server/.env` to the connection value for your MongoDB instance. Keep the real value private and never commit `.env` or paste credentials into documentation.

The safe environment example is:

```dotenv
PORT=5000
MONGODB_URI=
```

Optionally, set `VITE_API_URL` in the frontend environment to use a backend URL other than `http://localhost:5000`.

## How to run the frontend and backend

Start the backend in one terminal:

```sh
npm --prefix server run dev
```

Start the frontend in another terminal:

```sh
npm --prefix client run dev
```

Open the local URL printed by Vite. The API server waits for MongoDB to connect before it begins listening.

## Screenshots

### Dashboard

![JobTrack dashboard](screenshots/dashboard.png)

The dashboard displays application statistics and the main application tracking interface.

### Application form

![JobTrack application form](screenshots/application_form.png)

The application form provides fields for adding or editing job application details.

### Search and status filter

![JobTrack search and status filter](screenshots/search_filter.png)

The search field and status filter narrow the application list by company, job title, or status.

### MongoDB database

![JobTrack MongoDB database](screenshots/mongo_database.png)

The MongoDB collection stores the persisted application records managed by the MERN application.

## Error handling and validation

The API requires non-empty company and job-title values, validates MongoDB IDs, and uses Mongoose schema validation for status and persisted fields. Invalid input returns `400`; missing records return `404`. The frontend checks required fields, displays API errors, and provides loading, empty, and retry states. The server reports database connection failures without printing the connection value.

## Testing performed

The latest project checks produced these results:

- `npm --prefix client run build` — **passed**.
- `node --check` for the server entry point, database config, model, controller, and routes — **passed**.
- `npm --prefix client audit` — **0 vulnerabilities reported**.
- `npm --prefix server test` — **failed** because the current script is a placeholder that exits with `Error: no test specified`; no backend test suite is configured.
- `npm --prefix server audit` — **reported two moderate `minimatch` advisories through Nodemon**.

Browser-based CRUD, responsive-layout, and persistence-after-refresh checks still require manual verification against a disposable database.

## AI-assisted development experience

CodeZero was used as an AI development assistant during JobTrack planning, implementation, and code review. Generated or suggested work should be reviewed and verified by the project owner.

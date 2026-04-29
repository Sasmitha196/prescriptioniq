#  PrescriptionIQ — Smart Prescription Manager

A healthcare SaaS platform where patients manage prescriptions digitally, track medicine schedules, and doctors can monitor patient prescriptions.

## Tech Stack
- **Frontend:** React.js, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Auth:** JWT (JSON Web Tokens)

## Features
- Role-based login (Doctor / Patient)
- Add and manage prescriptions
- Track medicines by Morning / Afternoon / Night
- Mark medicines as taken daily
- Doctor dashboard to view all patient prescriptions

## ⚙️ How to Run Locally

### Backend
```bash
cd server
npm install
node server.js
```

### Frontend
```bash
cd client
npm install
npm start
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/prescriptions/:userId | Get prescriptions |
| POST | /api/prescriptions | Add prescription |
| DELETE | /api/prescriptions/:id | Delete prescription |
| GET | /api/medicines/:prescriptionId | Get medicines |
| PUT | /api/medicines/:id/taken | Mark as taken |

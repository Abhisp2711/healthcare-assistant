# AI Smart Healthcare Assistant

A production-ready full-stack healthcare mini-project built with:

- Frontend: Next.js App Router + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Authentication: JWT + bcrypt
- Notifications: Browser Notification API
- Optional media config: Cloudinary

## Project Structure

```text
healthcare-assistant/
├── client/
├── server/
└── README.md
```

## Backend Features

- User registration and login
- Password hashing with `bcryptjs`
- JWT-based protected routes
- Rule-based disease prediction
- Rule-based healthcare chatbot
- Doctor listing and specialization filter
- Appointment booking and cancellation
- Medicine reminder creation, completion, and deletion
- Demo doctor seed data on first run

## Frontend Pages

- `/login`
- `/register`
- `/dashboard`
- `/prediction`
- `/chatbot`
- `/doctors`
- `/appointments`

## Prerequisites

- Node.js installed
- MongoDB connection string

## Environment Setup

### 1. Backend environment

Create `server/.env` using `server/.env.example`:

```env
PORT=5000
MONGO_URI=<I will provide>
JWT_SECRET=<I will provide>
CLIENT_URL=http://localhost:3000
CLOUDINARY_CLOUD_NAME=<I will provide>
CLOUDINARY_API_KEY=<I will provide>
CLOUDINARY_API_SECRET=<I will provide>
EMAIL_USER=<your-gmail-address>
EMAIL_PASS=<your-gmail-app-password>
```

### 2. Frontend environment

Create `client/.env.local` using `client/.env.local.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Install Dependencies

### Backend

```bash
cd server
npm install
```

### Frontend

```bash
cd client
npm install
```

## Run Locally

Open two terminals.

### Terminal 1: backend

```bash
cd server
npm run dev
```

Backend runs at `http://localhost:5000`

### Terminal 2: frontend

```bash
cd client
npm run dev
```

Frontend runs at `http://localhost:3000`

## Demo Flow

1. Register a user.
2. Login with the same account.
3. Open Dashboard to view seeded doctors and summary cards.
4. Use Prediction to test disease prediction.
5. Use Doctors to filter specialists.
6. Use Appointments to book a doctor and create reminders.
7. Allow browser notifications to test reminder alerts.
8. Use Chatbot for health-related questions.

## Important Notes

- Doctors are auto-seeded when the backend starts and the doctor collection is empty.
- Cloudinary is configured as optional and is safe to leave unset for this version.
- Browser notifications work only after permission is granted by the user.
- Disease prediction and chatbot replies are rule-based for academic/demo purposes.

## Sample Postman Requests

### Register and Send OTP

**POST** `http://localhost:5000/api/auth/register`

```json
{
  "name": "Abhishek kumar singh",
  "email": "abhi@example.com",
  "password": "123456"
}
```

### Verify OTP and Create User

**POST** `http://localhost:5000/api/auth/verify-otp`

```json
{
  "email": "abhi@example.com",
  "otp": "123456"
}
```

### Login

**POST** `http://localhost:5000/api/auth/login`

```json
{
  "email": "abhi@example.com",
  "password": "123456"
}
```

Copy the returned token and use it in Postman:

```text
Authorization: Bearer YOUR_TOKEN_HERE
```

### Get Profile

**GET** `http://localhost:5000/api/auth/profile`

### Predict Disease

**POST** `http://localhost:5000/api/predictions`

```json
{
  "symptoms": ["fever", "body ache", "fatigue"]
}
```

### Chatbot

**POST** `http://localhost:5000/api/chatbot`

```json
{
  "message": "I have fever and cough"
}
```

### Get Doctors

**GET** `http://localhost:5000/api/doctors`

### Filter Doctors

**GET** `http://localhost:5000/api/doctors?specialization=Cardiologist`

### Book Appointment

**POST** `http://localhost:5000/api/appointments`

```json
{
  "doctorId": "PASTE_DOCTOR_ID_HERE",
  "date": "2026-04-10T10:30:00.000Z",
  "reason": "Fever and weakness for two days"
}
```

### Get User Appointments

**GET** `http://localhost:5000/api/appointments`

### Cancel Appointment

**PUT** `http://localhost:5000/api/appointments/APPOINTMENT_ID/cancel`

### Create Reminder

**POST** `http://localhost:5000/api/reminders`

```json
{
  "medicineName": "Paracetamol",
  "dosage": "1 tablet",
  "reminderTime": "2026-04-10T08:00:00.000Z",
  "frequency": "Daily",
  "notes": "Take after breakfast"
}
```

### Get Reminders

**GET** `http://localhost:5000/api/reminders`

### Complete Reminder

**PUT** `http://localhost:5000/api/reminders/REMINDER_ID/complete`

### Delete Reminder

**DELETE** `http://localhost:5000/api/reminders/REMINDER_ID`

## Verification Completed

- Backend JavaScript syntax check passed
- Backend production dependencies audit passed
- Frontend lint passed
- Frontend production build passed

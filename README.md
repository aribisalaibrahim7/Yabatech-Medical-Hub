# Yabatech Medical Center EHR-HMS

A web-based electronic health record and hospital management system for Yabatech Medical Center. The application includes a React staff portal and an Express API backed by MongoDB.

## Features

- Staff authentication and role-based access for administrators, doctors, nurses, receptionists, pharmacists, laboratory staff, and billing staff
- Patient registration and medical records
- Admissions, discharges, and ward bed management
- Pharmacy, laboratory, and billing workflows
- QR patient identification and scanning
- Dashboard summaries and audit logs

## Technology

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js 20+, Express, Mongoose
- Database: MongoDB 7 (the Docker Compose configuration uses MongoDB 7)

## Run with Docker Compose

With Docker and the Compose plugin installed, run from the repository root:

```sh
docker compose up --build
```

Open the frontend at [http://localhost](http://localhost). The API is available at `http://localhost:5000`, and its health endpoint is `http://localhost:5000/api/health`.

The backend seeds sample records automatically when it starts with an empty database. MongoDB data is stored in the `mongo_data` Docker volume.

**Deployment warning:** the current Compose configuration contains fixed signing and QR secrets. It is intended for local evaluation only; replace those values with securely managed secrets and configure appropriate network and TLS protections before deploying or exposing the services.

## Run locally

You need Node.js 20+, npm, and a MongoDB instance. Start MongoDB separately, then configure the backend.

Create `backend/.env` with values for your local environment. For example:

```dotenv
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ehrhms
JWT_SECRET=replace-with-a-long-random-secret
QR_HASH_SALT=replace-with-a-different-random-secret
ALLOW_MEMORY_DB=false
ALLOW_MEMORY_FALLBACK=false
```

Keep `.env` files and real credentials private. Do not copy secret values from any checked-in or example configuration into a deployed environment.

In one terminal, install and start the backend:

```sh
cd backend
npm ci
npm run dev
```

In another terminal, install and start the frontend:

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The Vite development server proxies `/api` requests to the backend on port `5000`.

In production, the frontend sends API requests to `https://yabatech-medical-hub.vercel.app` by default. To use a different backend, set `VITE_API_BASE_URL` in the frontend's Vercel project settings to the backend origin (without a trailing slash or `/api`), then redeploy.

## Database seeding

When the backend starts and finds no user accounts, it runs the initial seed, which creates sample users and clinical records. **Running `npm run seed` manually clears existing application records before repopulating the database.** Use it only with a disposable development database; never run it against data you need to keep.

## Tests and production build

Run the backend tests:

```sh
cd backend
npm test
```

Run the frontend tests:

```sh
cd frontend
npm test
```

Create a production frontend build:

```sh
cd frontend
npm run build
```

## API areas

The API is organized under `/api`: authentication, patients, admissions, beds, medical records, QR, dashboard, audit logs, pharmacy, billing, laboratory, and offices. Use `GET /api/health` to check API availability.

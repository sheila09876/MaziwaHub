# MaziwaHub – Dairy Cooperative Management System

**Live link:** https://maziwahub-wha0.onrender.com

**Health check:** https://maziwahub-wha0.onrender.com/health

## Project Description
MaziwaHub is a web-based dairy cooperative management system developed for Elgon Valley Dairy Cooperative. It uses Node.js, Express.js and MySQL to support milk delivery recording and certificate uploads.

## Technologies Used
- Node.js
- Express.js
- MySQL (Aiven Cloud)
- JavaScript
- Jest and Supertest
- Multer
- JSON Web Tokens (JWT)

## Project Setup

### 1. Clone the repository
```bash
git clone https://github.com/sheila09876/MaziwaHub.git
cd MaziwaHub
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add:

```env
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
DB_PORT=your_database_port
JWT_SECRET=your_secret_key
```

Use your actual database credentials. Never upload the `.env` file to GitHub.

### 4. Database SSL certificate
Place the Aiven CA certificate at:

```text
certificates/ca.pem
```

### 5. Create the database tables
Create the `farmers`, `centres` and `deliveries` tables in your MySQL database before starting the server.

### 6. Start the application
```bash
npm start
```

The server runs on port 3000 by default. On a hosting service, it uses the port given in the `PORT` environment variable.

### 7. Health Check
Visit:

```text
http://localhost:3000/health
```

Expected response:

```json
{
  "status": "ok"
}
```

## Testing

Run the automated tests (Jest and Supertest) with:

```bash
npm test
```

The tests cover `POST /api/deliveries`: a correct delivery (201), a missing litres value (400), a request without a token (401), and a farmer that does not exist (404).

## Certificate Uploads

The system supports PDF, JPG and PNG certificate uploads, with a maximum file size of 2 MB. Every saved file is given a new random name. Uploaded files are stored in the `uploads` directory.

## Deployment

MaziwaHub is deployed on Render and uses a hosted Aiven MySQL database. The secret values (database details and `JWT_SECRET`) are set as environment variables in the Render dashboard. They are not stored in GitHub.

## Security
- Environment variables are used to protect sensitive configuration.
- JWT is used for authentication.
- Database queries use parameterized placeholders where implemented.
- `.env`, `node_modules` and `uploads` are excluded from Git using `.gitignore`.

## Group Members and Tasks
| Member | Task |
|--------|------|
| (mitchel) | Task 1: Server and Routes |
| (salneta) | Task 2: Database |
| (nicole) | Task 3: REST API and Farmer Portal |
| (jeff) | Task 4: Login and Access Control |
| Sheila | Task 5: Testing, Uploads and Deployment |

## Repository
- Individual repository: https://github.com/sheila09876/MaziwaHub
- Group repository: https://github.com/MitchelleMatrix/maziawahub-bit3120
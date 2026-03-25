# BusyBrains E-Commerce Application
## React + Spring Boot + MySQL

---

## Project Structure

```
ecommerce-backend/    ← Spring Boot (Java 17)
ecommerce-frontend/   ← React + Vite
```

---

## Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+ and npm
- MySQL 8+

---

## Step 1 — MySQL Setup

```sql
CREATE DATABASE ecommerce_db;
```

Update `ecommerce-backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

---

## Step 2 — Run the Backend

```bash
cd ecommerce-backend
mvn spring-boot:run
```

Backend starts on **http://localhost:8080**

On first run, it auto-creates:
- **admin** / **password** (ROLE_ADMIN)
- **user** / **password** (ROLE_USER)
- 6 sample products

---

## Step 3 — Run the Frontend

```bash
cd ecommerce-frontend
npm install
npm run dev
```

Frontend starts on **http://localhost:5173**

---

## API Endpoints

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| POST | /api/auth/register | Public | Register |
| POST | /api/auth/login | Public | Login (returns JWT) |
| GET | /api/products | Public | List products |
| GET | /api/products/{id} | Public | Get product |
| POST | /api/products | Admin | Create product |
| PUT | /api/products/{id} | Admin | Update product |
| DELETE | /api/products/{id} | Admin | Delete product |
| GET | /api/profile | Auth | Get profile |
| PUT | /api/profile | Auth | Update profile |
| PUT | /api/profile/change-password | Auth | Change password |

---

## Default Accounts

| Username | Password | Role |
|----------|----------|------|
| admin | password | ADMIN |
| user | password | USER |

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Query
- **Backend:** Spring Boot 3.2, Spring Security, Spring Data JPA
- **Auth:** JWT (jjwt), BCrypt password hashing
- **Database:** MySQL 8 via Hibernate ORM
- **RBAC:** `@PreAuthorize("hasRole('ADMIN')")` annotations

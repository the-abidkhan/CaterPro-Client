
# CaterPro Client

CaterPro is a catering service management platform where customers can explore catering packages, book services, and manage their bookings. Managers can manage packages and event requests, while administrators can manage the platform.

## Live Application

- **Frontend:** https://cater-pro-client-pi.vercel.app
- **Backend API:** https://cater-pro-server-eight.vercel.app

## Repository

- **Client Repository:** https://github.com/the-abidkhan/CaterPro-Client
- **Server Repository:** https://github.com/the-abidkhan/CaterPro-Server

## Technologies Used

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Better Auth
- React Hot Toast
- React Icons
- Stripe integration

## Main Features

### Public Features
- Browse available catering packages.
- View package details and included menu items.
- Explore different catering categories.
- User registration and login.
- Google social login.

### Customer Dashboard
- Manage customer profile.
- View personal bookings.
- Track booking status.
- View payment information.
- Complete eligible payments.

### Manager Dashboard
- View manager dashboard information.
- Create and manage catering packages.
- Add menu items to packages.
- Edit and delete packages.
- Review booking requests.
- Accept or reject booking requests.
- Manage catering events.

### Admin Dashboard
- Manage platform users.
- Manage catering packages.
- Manage bookings.
- View payment information.
- Manage platform settings.

### Additional Features
- Role-based dashboard access.
- Authentication with Better Auth.
- Stripe payment integration.
- Toast notifications.
- Responsive user interface.
- AI-powered CaterPro Assistant.

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/the-abidkhan/CaterPro-Client.git
```

### 2. Open the project

```bash
cd CaterPro-Client
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SERVER_URL=http://localhost:5000
```

For production, use the deployed backend URL.

### 5. Start the development server

```bash
npm run dev
```

Open:

http://localhost:3000

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build the production application |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Backend Connection

The client communicates with the CaterPro Express API.

Default local backend:

`http://localhost:5000`

Configure the backend URL using `NEXT_PUBLIC_SERVER_URL`.

## Authentication

Better Auth handles authentication and session management.

Supported authentication includes:
- Email and password.
- Google OAuth.

User roles include:
- Customer
- Manager
- Admin

## Payment Integration

CaterPro uses Stripe for eligible customer payments.

The payment workflow is handled by the backend and integrated with the customer booking experience.

## Deployment

The frontend is deployed on Vercel.

Live URL:

https://cater-pro-client-pi.vercel.app

## Developer

**Md Abid Khan**

Frontend & Full-Stack Web Developer

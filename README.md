# StudioSpace

StudioSpace is a creative studio booking platform where users can discover studios, create listings, manage their own studio posts, and book available creative spaces.

## Live Website

[Visit StudioSpace](https://studiospace-henna.vercel.app/)

## Features

- User registration and login with Better Auth
- Google sign-in support
- Browse creative studios by category
- Search studios by name, location, or category
- Filter studios by price range
- View detailed studio information
- Add a new studio listing
- Update existing studio listings
- Delete studio listings with a confirmation dialog
- Create studio bookings
- View and cancel bookings
- Booking receipt page
- Responsive design for mobile, tablet, and desktop
- Light and dark mode support
- Form validation using Zod
- MongoDB database integration

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Shadcn UI
- Better Auth
- MongoDB
- Express.js
- Vercel
- Zod

## Dependencies

### Frontend

- `next`
- `react`
- `typescript`
- `better-auth`
- `mongodb`
- `zod`
- `lucide-react`
- `@base-ui/react`
- `tailwindcss`

### Backend

- `express`
- `mongodb`
- `jose`
- `cors`
- `dotenv`

## Installation and Setup

### Clone the repository

```bash
git clone YOUR_REPOSITORY_LINK_HERE
```

### Go to the frontend folder

```bash
cd frontend
```

### Install frontend dependencies

```bash
npm install
```

### Create a `.env` file inside the frontend folder

```env
MONGODB_URI=your_mongodb_connection_string
STUDIO_API_SECRET=your_shared_api_secret
BACKEND_API_URL=your_backend_url
BETTER_AUTH_URL=your_frontend_url
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_GOOGLE_CLIENT_ID=your_google_client_id
BETTER_AUTH_GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### Run the frontend application

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:3000
```

## Backend Setup

### Go to the backend folder

```bash
cd Backend
```

### Install backend dependencies

```bash
npm install
```

### Create a `.env` file inside the backend folder

```env
MONGODB_URI=your_mongodb_connection_string
STUDIO_API_SECRET=your_shared_api_secret
CLIENT_URL=http://localhost:3000
```

### Run the backend

```bash
node index.js
```

The backend will run at:

```text
http://localhost:8000
```

## Environment Variable Notes

- `MONGODB_URI` must point to your MongoDB Atlas database.
- `STUDIO_API_SECRET` must be the same in both frontend and backend.
- `BACKEND_API_URL` should contain the deployed backend URL.
- `BETTER_AUTH_URL` should contain the deployed frontend URL.
- Never upload `.env` files to GitHub.

## Author

Developed by Dev Bysaif.

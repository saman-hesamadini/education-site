# Online Learning Platform

A full-stack online learning platform built with **Next.js, React, and MongoDB**. This project provides an environment for browsing educational courses, managing user accounts, and handling course-related operations through an administrative dashboard.

## Features

### User Features

- User authentication with OTP verification.
- Browse and explore available courses.
- View course details and chapters.
- Add courses to the shopping cart.
- Checkout and payment flow.
- Submit and view course comments.
- Manage user profile and account settings.
- View purchased courses and licenses.

### Admin Dashboard

- Manage courses and course categories.
- Add and edit course information.
- Manage users and orders.
- Review, approve, delete, and reply to comments.
- Manage discounts.
- Access administrative dashboard and settings.

## Tech Stack

| Technology   | Purpose                    |
| ------------ | -------------------------- |
| Next.js      | Full-stack React framework |
| React        | User interface             |
| JavaScript   | Application logic          |
| Tailwind CSS | Styling                    |
| MongoDB      | Database                   |
| Mongoose     | MongoDB object modeling    |
| Axios        | HTTP requests              |
| JWT          | Authentication             |
| CKEditor 5   | Rich text editing          |

## Project Structure

```text
education-site/
├── app/
│   ├── (admin)/
│   ├── (auth)/
│   ├── (public)/
│   ├── (user)/
│   └── api/
├── components/
├── configs/
├── context/
├── models/
├── public/
├── utils/
├── middleware.js
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/saman-hesamadini/education-site.git
```

### 2. Navigate to the Project Directory

```bash
cd education-site
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory and configure the required environment variables.

```env
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_access_token_secret
```

Make sure to configure any additional environment variables required by your payment and SMS services.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build the application    |
| `npm run start` | Start production server  |

## Author

**Saman**

GitHub: [@saman-hesamadini](https://github.com/saman-hesamadini)

---

This project was developed as a hands-on full-stack learning experience, focusing on building practical web application features with Next.js and MongoDB.

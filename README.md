# CompassionCare Staffing

A modern healthcare staffing platform built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Redux Toolkit** and **RTK Query** for state management
- **React Hook Form** with **Zod** for form validation
- **ESLint** and **Prettier** for code quality

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Linting

```bash
npm run lint
```

### Formatting

```bash
npm run format
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── app_state/             # Redux store configuration
├── features/              # Feature modules (auth, dashboard)
├── shared/                # Shared components, utilities, and types
├── routes/                # Route definitions
├── config/                # Configuration files
└── styles/                # Global styles
```

## Environment Variables

Create a `.env.local` file in the root directory:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

## License

© 2023 CompassionCareStaffing. All rights reserved.


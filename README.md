# TravelTrucks

TravelTrucks is a web application for searching and renting campers. Users can browse available campers, filter them by different criteria, load additional results, and view detailed information about each camper.

## Features

- Home page with a call-to-action button
- Camper catalog with data fetched from the backend API
- Filtering by:
  - location
  - camper form
  - engine type
  - transmission

- Backend filtering using URL query parameters
- Pagination with **Load More**
- Empty state when no campers match the selected filters
- Loading state during asynchronous requests
- Camper details page
- Camper image gallery
- User reviews and ratings
- Camper booking form
- Booking requests sent to the backend API

## Technologies

- Next.js
- TypeScript
- React
- TanStack Query
- Axios
- CSS Modules
- React Icons
- Swiper

## Backend API

The project uses the TravelTrucks backend API.

API:

https://campers-api.goit.study

API documentation:

https://campers-api.goit.study/docs

## Getting Started

### Clone the repository

```bash
git clone https://github.com/vakulahelena/travel-trucks.git
cd travel-trucks
```

### Install dependencies

```bash
npm install
```

### Environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=https://campers-api.goit.study
```

### Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production build

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## Project Structure

```text
app/            # Next.js App Router pages
components/     # Reusable UI components
lib/            # API requests and application logic
public/         # Static assets
types/          # TypeScript types
```

## Author

**Helena Vakula**

GitHub: https://github.com/vakulahelena

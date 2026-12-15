# SOLARA - Solar Product Management App

Solara is a React-based single-page application built to manage solar products. The idea behind this project came from my interest in building a solar products website that could eventually be used for an actual business.

The application allows an administrator to view, search, add, update and delete products while keeping inventory information stored in a simulated backend.

## Live Demo

[View Solara on Vercel](https://solara-store-gold.vercel.app)

## Features

- Homepage displaying store information and inventory statistics.
- Product inventory with dynamic search and category filtering.
- Add, edit and delete products.
- Confirmation before deleting products.
- Form validation and error handling.
- Responsive design for desktop, tablet and mobile devices.
- Persistent data using JSON Server.
- Client-side routing using React Router.

## Technologies Used

- React
- JavaScript
- Vite
- React Router DOM
- JSON Server
- CSS
- Vitest
- React Testing Library
- ESLint
- Git and GitHub

## Getting Started

### Prerequisites

Make sure you have Node.js, npm and Git installed.

### Installation

Clone the repository:

```bash
git clone https://github.com/d-riuki/solara-store.git
cd solara-store
npm install
```

### Running the Application

Start the JSON Server backend in one terminal:

```bash
npm run server
```

Start the React application in a separate terminal:

```bash
npm run dev
```

The frontend runs at http://localhost:5173 and the backend runs at http://localhost:3001.

Both servers need to be running for the application to work fully.

## Application Routes

| Route              | Description              |
| ------------------ | ------------------------ |
| /                  | Homepage                 |
| /products          | Product inventory        |
| /products/new      | Add a new product        |
| /products/:id/edit | Edit an existing product |
| \*                 | Page not found           |

## API Endpoints

| Method | Endpoint      | Description             |
| ------ | ------------- | ----------------------- |
| GET    | /store_info   | Fetch store information |
| GET    | /products     | Fetch all products      |
| POST   | /products     | Add a product           |
| PATCH  | /products/:id | Update a product        |
| DELETE | /products/:id | Delete a product        |

## React Hooks and State Management

The application uses useState to manage local state, useEffect for data fetching, useContext to share product information, useRef for input focus and useId for accessible form labels.

Two custom hooks, useProducts and useStoreInfo, are used to separate data fetching and product management logic from the UI components.

## Project Structure

```text
solara-store/
├── public/images/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── styles/
│   ├── tests/
│   ├── App.jsx
│   └── main.jsx
├── db.json
├── package.json
├── vite.config.js
└── README.md
```

## Testing

The application includes 35 automated tests across five test suites covering routing, product management, search, filtering, form validation, CRUD requests and homepage functionality.

Run all tests:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Check for linting errors:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

All 35 tests passed during development, with no linting or production build errors.

## Known Limitations

- The application uses JSON Server instead of a production database.
- Administrator authentication is not implemented.
- Shopping cart, checkout and payment functionality are not included.
- Product prices and stock quantities are sample data.
- Product images are managed using local paths or image URLs rather than a file upload service.

## Future Improvements

- Connect the application to a real backend and database.
- Add secure administrator authentication.
- Introduce customer-facing shopping features.
- Add payment integration and order management.

## Author

Diana Muriuki

Developed as part of the Software Engineering programme at Moringa School.

GitHub: https://github.com/d-riuki

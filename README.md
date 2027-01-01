# Makeup Shop

A makeup e-commerce built with React for the front-end final exam.

## Technologies

React, Vite, React Router, Redux Toolkit with Thunk, JSON Server, Makeup API, CSS.

## How to run

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run server   # JSON Server on port 3001
npm run dev      # in a second terminal
```

Then open http://localhost:5173

## Test accounts

| Role  | Email         | Password |
| ----- | ------------- | -------- |
| Admin | admin@shop.it | admin123 |
| User  | user@shop.it  | user123  |

## Features

- Product catalogue with search, filters and pagination
- Product detail page (dynamic route)
- Cart saved in localStorage
- Login and registration with two roles
- Checkout and order history (logged users)
- Create, edit and delete products (admin)
- Protected routes and responsive layout

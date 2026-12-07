# grocery-inventory-app

An inventory management app for a grocery store.

**Live Demo:** [https://grocery-inventory-app-jgon.onrender.com/](https://grocery-inventory-app-jgon.onrender.com/)

## Features

- View list of products
- Create, Read, Update, Delete products
- Admin password protection for destructive actions (delete/update)

  <sub>
  *If you'd like to test this feature out, please contact me for access.
  </sub>

## Tech

- Node.js
- Express
- EJS
- CSS

## Deployment

- Render
- Neon

## Run Locally

Create a '.env' file in the project root with:

- `PORT`
- `HOST`
- `DATABASE_URL` (local PostgreSQL connection string)
- `ADMINPASSWORD`

Example:

    PORT=3001
    HOST=localhost
    DATABASE_URL=postgresql://user:password@localhost:5432/inventory
    ADMINPASSWORD=your-password-here

- npm install
- npm run dev

- Then open <http://localhost:3001>

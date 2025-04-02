[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/Br5Hzwf0)

# Make IT Happen - EJS & Knex Demo

This project is a demonstration of building a full-stack web application using Node.js, Express, EJS, Knex.js, and Objection.js. It was developed as part of the Programming 3 course at Arteveldehogeschool Gent.

## Features

- **User Authentication**
  - Registration with first name, last name, email, and password (hashed).
  - Login with email and password.
  - Logout functionality that redirects to the login page.

- **Protected Routes**
  - Only authenticated users can access the main application.
  - Each user sees only their own todo items and categories.

- **Todo CRUD Operations**
  - Create, read, update, and delete todo items.
  - Mark tasks as done and revert them back to pending if needed.

- **Category Management**
  - Create, read, update, and delete categories.
  - User-specific data filtering so that each user manages only their own categories and tasks.

- **Templating with EJS**
  - Dynamic HTML rendering using EJS.
  - Custom layouts and partials with Express EJS Layouts.

- **Database Integration**
  - SQLite database managed using Knex.js migrations.
  - Objection.js models to interact with the database.

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-folder>

2. Install dependencies:
    npm install


3. Create a .env file in the root directory with the following variables

PORT=3000
DATABASE_TYPE=sqlite
DATABASE_NAME=make_it_happen.sqlite3
NODE_ENV=development
TOKEN_SALT=your_token_salt_here

4. Run migrations:

npx knex migrate:latest

5. Run seed files:
 
 npx knex seed:run


6.  Start the server

npm run start or npm run start:dev

## Project Structure
src/app.js: Main application file where Express routes and middleware are configured.

src/controllers/: Contains controllers for page rendering, authentication, and API routes for tasks and categories.

src/models/: Objection.js models representing the database tables.

src/migrations/: Knex migration files for creating and updating the database schema.

src/seeds/: Seed files to populate the database with initial data.

src/views/: EJS templates for rendering HTML pages (layouts, partials, and views).

public/: Static assets (CSS and JavaScript file).

## Learning Objectives

Learn how to use EJS as a templating engine with Express.

Understand database schema creation and CRUD operations using Knex.js and Objection.js.

Implement user authentication and authorization with JSON Web Tokens (JWT).

Build a user-specific application where each user interacts only with their own data.

## References

https://ejs.co/
https://www.npmjs.com/package/express-ejs-layouts
https://knexjs.org/
https://marked.js.org/

## Author

Omer Asik
https://www.linkedin.com/in/omerasik/










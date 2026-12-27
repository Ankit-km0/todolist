# Todo List App

A task manager with user accounts, built with Node.js, Express, MongoDB and EJS. Each user sees their own task list.

## Features

- Sign up, log in and log out
- Passwords hashed with bcrypt
- Login sessions using JWT stored in an HTTP-only cookie
- Add, view, update and delete tasks

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Views:** EJS, CSS
- **Authentication:** JSON Web Tokens, bcrypt

## Project Structure

```
todolist/
├── controler/     # sign-up, login and logout logic
├── middleware/    # route protection
├── models/        # user schema
├── public/css/    # styles
├── routes/        # authentication routes
├── views/         # EJS pages
└── server.js      # entry point and task routes
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- MongoDB running locally on port 27017

### Installation

```bash
git clone https://github.com/Ankit-km0/todolist.git
cd todolist
npm install
JWT_SECRET=any-long-random-text node server.js
```

Then open http://localhost:3200/signup to create an account. Your tasks are at http://localhost:3200/list.

## Future Improvements

- Add natural-language task entry using an LLM API

## Author

Ankit ([@Ankit-km0](https://github.com/Ankit-km0))

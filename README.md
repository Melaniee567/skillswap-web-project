# SkillSwap – Student Skill Exchange Platform

**Team:** Demidova Milana, Zulkharnay Nurdaulet

**Repository:** <https://github.com/Melaniee567/skillswap-web-project>

SkillSwap is a web application where university students share their skills and learn from each other. A student can publish a skill, book a session with another student, and leave a review after the session is completed.

The goal is to give students one simple place to find help, offer their knowledge and see feedback from others.

## Main features

- Registration, login and logout with sessions
- Password hashing with bcrypt
- Skill catalogue with search, sorting and pagination
- Creating, editing and deleting your own skills
- Booking a session for a chosen date, with a message to the teacher
- Accepting, rejecting and completing booking requests
- Deleting your own pending or rejected bookings
- Reviews with a rating from 1 to 5 for completed sessions, one review per booking
- Viewing own reviews
- Protected pages: guests are redirected to the login page, and only the owner can change a skill
- Server-side validation with messages
- Clear error messages, a custom 404 page and central error handling

## Technologies

| Part | Technology |
|---|---|
| Server | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Pages | EJS, express-ejs-layouts, CSS |
| Sessions | express-session, connect-mongo |
| Passwords | bcryptjs |
| Configuration | dotenv |
| Development | nodemon |

## Requirements

- Node.js 20.19 or newer
- MongoDB Community Server running on your computer
- Git
- MongoDB Compass (optional, to view the data)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Melaniee567/skillswap-web-project.git
cd skillswap-web-project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the `.env` file

Copy the example file.

macOS / Linux:

```bash
cp .env.example .env
```

Windows (Command Prompt):

```bash
copy .env.example .env
```

Open `.env` and replace the session secret with your own long random string:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/skillswap
SESSION_SECRET=your_session_secret_here
```

Do not commit `.env` to GitHub. It is already listed in `.gitignore`.

### 4. Start MongoDB

macOS (Homebrew):

```bash
brew tap mongodb/brew
brew trust mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

`brew trust` is needed only in newer Homebrew versions, which ask you to confirm third-party sources.

Windows: install MongoDB Community Server and keep the option **Install MongoDB as a Service** selected. MongoDB will then start automatically.

### 5. Add test data

```bash
node seed.js
```

**Warning:** this command deletes all users, skills, bookings and reviews in the database from `.env` before adding the test data. Run it once, during the first setup.

### 6. Start the application

```bash
npm start
```

Open <http://localhost:3000> in your browser.

During development, use `npm run dev`: it restarts the server after every change.

## Test accounts

These accounts are created by `node seed.js`. The password for all of them is `Test12345!`.

| Name | Email | Skills |
|---|---|---|
| Alex Johnson | alex@example.com | Programming |
| Emma Wilson | emma@example.com | Languages |
| Daniel Smith | daniel@example.com | Design |
| Sophia Brown | sophia@example.com | Music |
| Oliver Davis | oliver@example.com | Business |

## Project structure

```text
skillswap-web-project/
├── config/        database connection
├── controllers/   application logic
├── docs/          ER diagram and project plan
├── middleware/    login check, owner check, error handling
├── models/        User, Skill, Booking, Review
├── public/        CSS
├── routes/        application routes
├── views/         EJS pages, layout and partials
├── .env.example   example configuration
├── AI_LOG.md      how AI was used
├── README.md      this file
├── seed.js        test data
└── server.js      entry point
```

## Database

The application uses four models:

- **User** owns skills, requests bookings and writes reviews
- **Skill** belongs to one user
- **Booking** connects a student with a skill
- **Review** belongs to one booking

## Work distribution

| Team member | Responsibility |
|---|---|
| Demidova Milana | Project setup, models, login and sessions, Skill CRUD, bookings, creating reviews, seed data |
| Zulkharnay Nurdaulet | Review details, editing and deletion, validation of registration and login forms, testing, README, ER diagram, Project Plan |

## AI declaration

- **Tools used:** ChatGPT and Claude.
- **Share of the code that started as AI output:** ChatGPT was used as a development assistance tool for requirement analysis, planning, programming explanations, troubleshooting, and documentation.
Also Claude wa used in order of Understanding the project's logic.
All AI-assisted suggestions were reviewed and relevant application functionality was tested.
- **Parts written mainly by hand:** We tested the output of the project how well it works.
- **Understanding:**
| Member | Signature | Date |
|---|---|---|
| Demidova Milana 
| Zulkharnay Nurdaulet

Details are in [AI_LOG.md](AI_LOG.md).

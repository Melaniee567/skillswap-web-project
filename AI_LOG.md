# AI Log – SkillSwap

**Team:** Demidova Milana, Zulkharnay Nurdaulet
**Course:** VR 113153 Web Development II
**Tools:** ChatGPT, Claude

## Milana, Nurdaulet: planning and development

### Entry 1 — Milana, Nurdaulet
- Tool: ChatGPT
- Goal: Understand the project requirements and plan the work
- Prompt: "Help me understand the Web Development II group project requirements. Summarize the technical requirements, required features, project structure and final submission requirements."
- Output used: list of development tasks
- Problems found: No issues found.
- Changes made: Compared the suggested tasks with the original assignment PDF and used the PDF as the authoritative source. PDF
- What was learned: AI can help organize a large assignment, but the original requirements must always be checked.

### Entry 2 — Milana, Nurdaulet
- Tool: ChatGPT
- Goal: Choose the project concept and define its users and functionality
- Prompt: "Help me develop a student skill-exchange platform concept. Suggest its target users, main features and user stories."
- Output used:  The SkillSwap concept, project description, target users and initial user stories.
- Problems found: Some suggested features could make the project too large for the available development time.
- Changes made: Reviewed the suggestions and selected a realistic scope focused on skill listings, bookings, user accounts and reviews.
- What was learned: A project should have a clear target audience and a manageable set of features within an appropriate time horizon.

### Entry 3 — Milana, Nurdaulet
- Tool: ChatGPT
- Goal: Understand and organize the MVC project structure.
- Prompt: "Explain how to structure an Express, EJS and MongoDB application using MVC. Suggest folders for models, views, controllers, routes, middleware and configuration."
- Output used: The proposed folder structure for config/, models/, views/, controllers/, routes/, middleware/ and public/.
- Problems found: A suggested folder structure does not automatically guarantee that the application follows MVC correctly.
- Changes made: Connected the routes, controllers, models and EJS views, then launched the application and tested the main pages.
- What was learned: Models manage data, views display the interface, controllers handle application logic, and routes connect URLs to controller functions.

### Entry 4 — Milana
- Tool: ChatGPT
- Goal: Understand and implement the User, Skill, Booking and Review data models and their relationships.
- Prompt: "Help me design Mongoose schemas for a student skill-exchange platform. Include validation, timestamps and ObjectId references between users, skills, bookings and reviews."
- Output used: Guidance for models/User.js, models/Skill.js, models/Booking.js and models/Review.js.
- Problems found: The generated schema suggestions needed to be checked against the actual application requirements and relationships.
- Changes made: Reviewed the fields and validation rules, connected related models using ObjectId references and checked seeded records in MongoDB Compass.
- What was learned: Mongoose schemas define document structure and validation. ObjectId references connect related documents, while populate() retrieves related information.

### Entry 5 — Nurdaulet
- Tool: ChatGPT
- Goal: Understand registration, login, logout, password hashing and session-based authentication.
- Prompt: "Explain how to implement registration and login in an Express application using bcryptjs and express-session. Show how to protect routes and store sessions in MongoDB."
- Output used: Guidance for controllers/authController.js, middleware/authMiddleware.js and the session configuration in server.js.
- Problems found: It was important to distinguish the session ID stored in the browser cookie from the session data stored on the server.
- Changes made: Reviewed the session configuration and tested registration, duplicate emails, incorrect passwords, logout and protected routes in the browser.
- What was learned: Passwords should be hashed with bcryptjs, and session-based authentication allows the application to identify a logged-in user across requests.

### Entry 6 — Milana (for  Skill)
- Tool: ChatGPT
- Goal: Implement and understand Skill CRUD, ownership checks, search, sorting and pagination.
- Prompt: "Help me implement the skill controller in an Express and Mongoose application. Explain how to create, display, edit and delete skills, protect ownership, and add search, sorting and pagination."
- Output used: Guidance for controllers/skillController.js, middleware/ownerMiddleware.js, routes/skillRoutes.js and the skill EJS pages.
- Problems found:  A logged-in user must not automatically be allowed to edit or delete every skill. Ownership must also be checked.
- Changes made: Tested creating, editing and deleting skills, as well as searching, sorting and pagination. Checked that users could not modify listings belonging to other users.
- What was learned: CRUD operations manage the complete lifecycle of records. Middleware can protect routes, and MongoDB queries support search, sorting and pagination.

### Entry 7 — Nurdaulet (for Bookings)
- Tool: ChatGPT
- Goal: Understand the booking process and booking status changes.
- Prompt: "Explain how to implement a booking system using Express and Mongoose. Show how students create booking requests and how skill owners manage their statuses."
- Output used:  Guidance for controllers/bookingController.js, the Booking model and the booking EJS pages.
- Problems found: Booking operations require permission checks. The student who creates a booking and the owner of the selected skill have different permissions.
- Changes made: Tested booking creation, received booking requests, accepting and completing a booking, and the booking list using different test accounts. 
- What was learned: A booking connects a student with a skill. Status values represent the progress of a booking, and access checks are needed to protect booking operations.

### Entry 8 — Milana
- Tool: ChatGPT
- Goal: Creating reviews and the public list of reviews
- Prompt: "Help me design a review system connected to completed bookings. Explain how to check permissions, prevent duplicate reviews and display reviews with reviewer information."
- Output used: Guidance for models/Review.js and the createReview and getReviews functions in controllers/reviewController.js.
- Problems found: A review should not be accepted for an unfinished booking, and the same booking should not receive multiple reviews.
- Changes made: Tested submitting a review after completing a booking, checked the public reviews page and verified duplicate-review prevention.
- What was learned: Related records should be checked before creating a review. Database constraints and controller checks can work together to prevent duplicate submissions.

### Entry 9 — Milana
- Tool: ChatGPT
- Goal: Create realistic test data for development.
- Prompt: "Help me create a Mongoose seed script for SkillSwap with test users, skills, bookings and reviews."
- Output used:  Guidance for seed.js.
- Problems found: A seed script that clears collections can delete existing database records if it is run again.
- Changes made: Ran the script intentionally and checked the created users, skills, bookings and reviews in MongoDB Compass.
- What was learned: Seed scripts make development and testing easier, but destructive database operations must be understood before running them.

### Entry 10 — Milana
- Tool: ChatGPT
- Goal: Prepare safe configuration files for sharing the project on GitHub.
- Prompt: "Explain how to protect environment variables in a Node.js project and create an .env.example file without exposing real secrets."
- Output used:  Guidance for .env.example and .gitignore.
- Problems found: The real .env file contains local configuration and secrets and should not be committed to GitHub.
- Changes made: Created .env.example with placeholder values, checked that .env was ignored by Git and committed and pushed the example file (commit e5a0a33).
- What was learned: Environment variables should be kept outside the public repository. An example file documents the required configuration without exposing actual secrets.

## Milana: wrong or incomplete AI output

### Entry 11 — Milana
- Tool: ChatGPT
- Goal: Check form validation and understand the difference between browser-side and server-side validation.
- Prompt: "Help me test form validation in SkillSwap, including registration and skill creation. Explain how to verify that invalid data is rejected by the server."
- Output used: No unverified browser validation result was accepted as proof of complete server-side validation.
- Problems found: Browser messages for empty required fields were initially treated as evidence that validation worked. However, browser validation can be bypassed, so it does not prove that the server validates incoming data.
- Changes made:  Separately tested duplicate email registration, short passwords, invalid skill titles and empty edit forms. Checked that validation messages appeared and that entered values were preserved in the tested skill forms.
- What was learned: Client-side validation improves usability, but server-side validation is necessary because requests can be sent without relying on browser form checks.

### Entry 12 — Nurdaulet
- Tool: ChatGPT
- Goal: Check whether the Booking functionality satisfies full CRUD requirements.
- Prompt: "Review the Booking functionality against the assignment's CRUD requirements. Identify which create, read, update and delete operations are implemented."
- Output used: The initial assessment was not treated as final proof of full CRUD.
- Problems found: The initial assessment described Booking CRUD as practically complete without verifying every operation. The application did not have a separate page for viewing one booking or an edit form for a booking.
- Changes made: Compared the implemented booking operations with the assignment requirements and identified the missing details and edit functionality. The team reconsidered which models should provide full CRUD.
- What was learned: CRUD must be checked operation by operation. Creating a record, listing records and changing a status do not automatically mean that a model has full CRUD through the required forms and pages.

## Nurdaulet: setup, Review CRUD, validation and testing

### Entry 13 — Nurdaulet
- Tool: Claude
- Goal: Run the project on my computer
- Prompt: "I have the group project. What should I do to set it up on my computer?" with `package.json`, `package-lock.json`, `server.js` and `seed.js` attached
- Output used: setup steps, later used in the README
- Problems found: the files were not enough to run the site, so I sent the full project
- Changes made: 
- What was learned: I learned how to install and use mongoDb for the projects

### Entry 14 — Nurdaulet
- Tool: Claude
- Goal: Install MongoDB on a Mac
- Prompt: The Homebrew error text: "Refusing to load formula mongodb/brew/mongodb-community from untrusted tap mongodb/brew".
- Output used: The suggested command brew trust mongodb/brew.
- Problems found: Incomplete output: the first instructions did not mention trusting the Homebrew tap, so the installation stopped.
- Changes made:  Added the missing step to the setup instructions/README.
- What was learned: Installation instructions can depend on the operating system and package manager configuration. Error messages should be checked rather than ignored.

### Entry 15 — Nurdaulet
- Tool: Claude
- Goal: Review the project against the remaining task list.
- Prompt: the team task list, including "Check please the CRUD performance for Skills, Bookings models and other models too", and "Work thorugh the error handling, are there some to add or correct in terms of error-handling"
- Output used: A list of potential issues to investigate.
- Problems found: ncorrect earlier assessment: an earlier response had suggested that no code changes were needed. A later review identified a mobile navigation layout problem and insufficient password-length validation.
- Changes made: fixed in the validation entries
- What was learned: A general code review does not replace testing actual pages and forms at different screen sizes and with invalid input.

### Entry 16 — Nurdaulet
- Tool: Claude
- Goal: Project documents
- Prompt: The original project requirements PDF.
- Output used: Project PDF requirements and ER diagram based on the code
- Problems found: 
- Changes made: 
- What was learned: 

# MT2-LABEXAM — Online Library Management Application

Technology: Node.js, Express.js and MongoDB.

## Project contents
- `expressApp.js` — Part A REST API using an in-memory JavaScript array.
- `library.mongodb.js` — Part B MongoDB setup and Q5–Q9 queries.
- `screenshots/` — Includes the supplied `home.png` and `about.png`; add the remaining execution screenshots here.

## Part A: setup and run
1. Install Node.js.
2. Open this folder in VS Code / terminal.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the Express server:
   ```bash
   npm start
   ```
5. Open `http://localhost:4000`.

Expected terminal message:
`Express Server running at http://localhost:4000`

### API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Welcome HTML page |
| GET | `/about` | Library information HTML page |
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get one book |
| POST | `/books` | Add a book |
| PUT | `/books/:id` | Update a book without changing its ID |
| DELETE | `/books/:id` | Delete a book |

### Sample POST body (Postman → Body → raw → JSON)
```json
{
  "id": 4,
  "title": "Web Basics",
  "author": "S. Gupta",
  "category": "Programming",
  "price": 350,
  "availableCopies": 2
}
```

## Part B: MongoDB
1. Start MongoDB and open `mongosh` (or MongoDB Compass).
2. Run the commands in `library.mongodb.js` in order.
3. Run the initial `insertMany()` setup only once. To reset and repeat the practical, run `db.books.drop()` first, then rerun the script.
4. Record screenshots of the output for setup and Q5–Q9.

## Screenshots to capture for submission
Already included: `home.png` and `about.png` (provided browser screenshots). Still capture and add:
- Running Express server terminal.
- `/` and `/about` pages in browser.
- Postman GET all books and GET one book.
- Postman POST, PUT and DELETE requests.
- One error response (for example, a missing book or invalid JSON).
- MongoDB output for Q5, Q6, Q7, Q8 and Q9.

## Git commands for submission
Create an empty GitHub repository named `MT2-LABEXAM`, then run:

```bash
git init
git add .gitignore package.json package-lock.json
git commit -m "Initial project setup"

git add expressApp.js
git commit -m "Add Express library API"

git add library.mongodb.js
git commit -m "Add MongoDB queries"

git add README.md screenshots
git commit -m "Add documentation and screenshots"

git branch -M main
git remote add origin https://github.com/<username>/MT2-LABEXAM.git
git push -u origin main
```

Replace `<username>` with your GitHub username. `package-lock.json` is generated automatically after `npm install`.

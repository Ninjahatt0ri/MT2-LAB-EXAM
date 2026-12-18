# MT2-LABEXAM — Campus Canteen Ordering Application

Technology: Node.js, Express.js and MongoDB.

## Project contents
- `expressApp.js`: Part A REST API. Uses an in-memory JavaScript array; MongoDB is not used by this server.
- `canteen.mongodb.js`: Part B MongoDB setup and Q5–Q9 queries.
- `screenshots/`: Add your own screenshots of testing and outputs here.

## Requirements
Install Node.js (LTS) and MongoDB Community Server with `mongosh` (for Part B).
Postman is recommended for testing POST, PUT and DELETE requests.

## Part A — Run Express API
1. Open a terminal in this project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node expressApp.js
   ```
   Or use `npm start`.
4. Terminal should show:
   `Express Server running at http://localhost:5000`
5. Open these pages in a browser:
   - http://localhost:5000/
   - http://localhost:5000/timings
   - http://localhost:5000/dishes
   - http://localhost:5000/dishes?category=Snacks
   - http://localhost:5000/dishes/1

Stop the server with `Ctrl + C`. Part A data is stored in memory and resets whenever the server restarts.

## Part A — Postman tests
Use method and URL:
- GET `http://localhost:5000/dishes`
- GET `http://localhost:5000/dishes?category=Snacks`
- GET `http://localhost:5000/dishes/1`
- POST `http://localhost:5000/dishes`
- PUT `http://localhost:5000/dishes/1`
- DELETE `http://localhost:5000/dishes/1`

For POST and PUT, select **Body → raw → JSON** and send a JSON body.

Example POST body:
```json
{
  "id": 4,
  "name": "Poha",
  "cuisine": "Indian",
  "category": "Breakfast",
  "price": 40,
  "quantityAvailable": 18
}
```

Example PUT body:
```json
{
  "name": "Veg Burger Deluxe",
  "price": 100,
  "quantityAvailable": 25
}
```

Expected status codes:
- GET success: `200`
- POST success: `201`; missing/invalid fields: `400`; duplicate id: `409`
- PUT/DELETE success: `200`; missing dish: `404`
- Unknown route: `404`; malformed JSON: `400`; other server error: `500`

## Part B — MongoDB
1. Start MongoDB Server.
2. Open a terminal and run `mongosh`.
3. From the project folder, run:
   ```javascript
   load("canteen.mongodb.js")
   ```
   This executes the setup and Q5–Q9 in order.
4. The setup `insertMany()` is intended to run once on a fresh database. If you run the file again, duplicate-key errors may occur. To reset before rerunning:
   ```javascript
   use canteenDB
   db.dishes.drop()
   ```
   Then run `load("canteen.mongodb.js")` again.

Alternatively, open `canteen.mongodb.js` in MongoDB Compass Playground and execute its commands in order.

## Routes summary
| Method | Route | Purpose |
|---|---|---|
| GET | `/` | Welcome HTML page |
| GET | `/timings` | Canteen name and serving hours in HTML |
| GET | `/dishes` | Get all dishes; optional `category` query filter |
| GET | `/dishes/:id` | Get one dish by id |
| POST | `/dishes` | Add a dish |
| PUT | `/dishes/:id` | Update dish fields without changing id |
| DELETE | `/dishes/:id` | Delete a dish |

## GitHub submission
Create an empty GitHub repository named `MT2-LABEXAM`, then run these commands from this folder (replace `<username>`):
```bash
git init
git add .gitignore package.json package-lock.json
git commit -m "Initial project setup"
git add expressApp.js
git commit -m "Add Express canteen API"
git add canteen.mongodb.js
git commit -m "Add MongoDB queries"
git add README.md screenshots
git commit -m "Add documentation and screenshots"
git branch -M main
git remote add origin https://github.com/<username>/MT2-LABEXAM.git
git push -u origin main
```
`package-lock.json` is generated automatically after `npm install`.

## Screenshots to capture for submission
Add screenshots of:
1. Running Express server terminal.
2. `/` and `/timings` HTML pages.
3. Postman GET, POST, PUT and DELETE requests.
4. One error response (for example, 404 missing dish).
5. MongoDB output for each of Q5, Q6, Q7, Q8 and Q9.

Do not submit sample screenshots as if they were your own execution; run the project and capture your actual outputs.

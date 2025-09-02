# People Search App

This project is a simple web application for showing how to send json-data from client to server. It uses Node.js, Express and a static HTML/JS frontend.

## Features
- Add json-data in client request and exctract json-data in server endpoint.


## Setup & Run
1. Install dependencies:
  ```bash
  npm install
  ```
2. Update the database connection details in server/server.js if needed.
3. Start the server:
  ```bash
  npm start
  ```
4. Open your browser and go to [http://localhost:3000](http://localhost:3000)
5. Open the devtools on your browser to show the console.

## Project Structure
- `server.js` – Express server and API routes
- `client/index.html` – Main web page
- `client/app.js` – Frontend logic for searching and displaying people

## API Endpoints
- `GET /api/test` – Endpoint where we extract json-data from the request.

## Customization
- Change frontend or backend logic as needed

---
Created for educational purposes. Feel free to modify and extend!
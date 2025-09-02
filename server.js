// Import the express package/module
// Express is a web framework for Node.js that makes it easy to create web servers and APIs
import express from 'express';

// Import the MySQL database driver (promise version)
// This allows us to connect to and query a MySQL database using async/await
import mysql from 'mysql2/promise';

// Create an Express web server instance called 'app'
const app = express();

// Middelware to allow express to handle json-data from the requests. 
app.use(express.json())

// Serve all static files (HTML, CSS, JS, images) from the 'client' folder
// This means visiting http://localhost:3000 will show client/index.html
app.use(express.static('client'));

// Start the server and listen for requests on port 3000
// When the server starts, print a message to the terminal
app.listen(3000, () =>
  console.log('Listening on http://localhost:3000'));

// Create a connection to the MySQL database
// Replace the credentials below with your own database details
// TODO: Replace the placeholder values below with your own MySQL database credentials
const db = await mysql.createConnection({
  host: '5.189.183.23',
  port: 4567, 
  user: 'dm24-hbg-grupp8',
  password: 'HYRNK71837',
  database: 'dm24-hbg-grupp8'
});

app.post('/api/test', async (request, response) => {
  console.log("Nu är vi inne i endpointen för /api/test")
  console.log(request.body)
  return response.status(200).json({"test": "det funkar!"});
});
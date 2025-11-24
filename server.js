// Load the built-in HTTP module
const http = require("http");

// Create the server
const server = http.createServer((req, res) => {
  
  // Log every request to the console
  console.log(`Request received: ${req.url}`);

  // Set header (optional but makes response clearer)
  res.writeHead(200, { "Content-Type": "text/html" });

  // Routing (very simple)
  if (req.url === "/") {
    res.write("<h1>Welcome to my Node.js Server!</h1>");
    res.write("<p>This is the home page.</p>");
  } 
  else if (req.url === "/about") {
    res.write("<h1>About Page</h1>");
    res.write("<p>This is a simple Node.js pure HTTP server.</p>");
  }
  else if (req.url === "/contact") {
    res.write("<h1>Contact Page</h1>");
    res.write("<p>Email: example@gmail.com</p>");
  }
  else {
    res.write("<h1>404 Not Found</h1>");
    res.write("<p>The page you are looking for does not exist.</p>");
  }

  // End the response
  res.end();
});

// Start listening on port 3000
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

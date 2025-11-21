const http = require("http");

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html");

  const url = req.url.toLocaleLowerCase();

  if (url == "/") {
    res.write(`
            
    <!DOCTYPE html>
    <html lang="en">
        <head>
         <title>Home</title>
        </head>
       <body>
       <h1>Welcome To Home Page</h1>
       </body>
    </html>
            
            `);

    return res.end()
  }
   else if (url == "/about") {
    res.write(`    
    <!DOCTYPE html>
    <html lang="en">
        <head>
         <title>Home</title>
        </head>
       <body>
       <h1>Welcome To About Page</h1>
       </body>
    </html>`)

    return res.end()

  }

  else if (url == "/contact") {
    res.write(`    
    <!DOCTYPE html>
    <html lang="en">
        <head>
         <title>Home</title>
        </head>
       <body>
       <h1>Welcome To Contact Page</h1>
       </body>
    </html>`)
    return res.end()

  }

  else if (url == "/services") {
    res.write(`
    <!DOCTYPE html>
    <html lang="en">
        <head>
         <title>Home</title>
        </head>
       <body>
       <h1>Welcome To Services Page</h1>
       </body>
    </html>`)
    return res.end()

  }

  else {
    res.write(`    
    <!DOCTYPE html>
    <html lang="en">
        <head>
         <title>Home</title>
        </head>
       <body>
       <h1>404 - Page Not Found</h1>
       </body>
    </html>`)
    return res.end()

  }

});

const port = 3000;

server.listen(port, () => {
  console.log(`http://localhost:${port}`);
});

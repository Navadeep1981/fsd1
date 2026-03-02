var http = require('http');

var messages = [
    'Hello World',
    'From a basic Node.js server',
    'Take Luck'
];

http.createServer(function (req, res) {

    res.setHeader("Content-Type", "text/html");
    res.writeHead(200);

    res.write('<html><head><title>Simple HTTP Server</title></head>');
    res.write('<body>');

    for (var idx in messages) {
        res.write('<h1>' + messages[idx] + '</h1>');
    }

    res.end('</body></html>');

}).listen(8080);

console.log("Server running at http://localhost:8080/");
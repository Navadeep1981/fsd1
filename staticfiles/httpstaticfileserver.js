var fs = require('fs');
var http = require('http');
var url = require('url');

var ROOT_DIR = "html/";

http.createServer(function (req, res) {

    var urlObj = url.parse(req.url, true);

    fs.readFile(ROOT_DIR + urlObj.pathname, function (err, data) {

        if (err) {
            res.writeHead(404);
            res.end("File Not Found");
            return;
        }

        res.writeHead(200);
        res.end(data);

    });

}).listen(8080);

console.log("Server running at http://localhost:8080/");
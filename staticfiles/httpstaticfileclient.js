var http = require('http');

var options = {
    hostname: 'localhost',
    port: 8080,
    path: '/hello.html',
    method: 'GET'
};

function handleResponse(response) {

    var serverData = '';

    response.on('data', function (chunk) {
        serverData += chunk;
    });

    response.on('end', function () {
        console.log(serverData);
    });
}

var req = http.request(options, handleResponse);
req.end();
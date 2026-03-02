var fs = require('fs');

fs.writeFile('file.txt', "Welcome to call back", function(err) {
    if (err) throw err;
    console.log("File created successfully!");
});
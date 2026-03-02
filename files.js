const fs = require('fs');

fs.writeFile('sample.txt', 'Hello World!\n', (err) => {
    if (err) throw err;
    console.log("File written successfully.");

    fs.readFile('sample.txt', 'utf8', (err, data) => {
        if (err) throw err;
        console.log("File content:");
        console.log(data);

        fs.appendFile('sample.txt', 'This is appended text.\n', (err) => {
            if (err) throw err;
            console.log("Content appended successfully.");

            fs.readFile('sample.txt', 'utf8', (err, updatedData) => {
                if (err) throw err;
                console.log("Updated File content:");
                console.log(updatedData);

                fs.rename('sample.txt', 'newSample.txt', (err) => {
                    if (err) throw err;
                    console.log("File renamed successfully.");

                    fs.unlink('newSample.txt', (err) => {
                        if (err) throw err;
                        console.log("File deleted successfully.");
                    });
                });
            });
        });
    });
});
const fs=require('fs');

fs.writeFile('sample.txt','This is my text',(err)=>{
    if(err) throw err;
    console.log("Written Successfully");

    fs.readFile('sample.txt','utf8',(err,data)=>{
        if(err) throw err;
        console.log("File Content: ");
        console.log(data);

        fs.appendFile('sample.txt','This is appended',(err)=>{
            if(err) throw err;
            console.log("Appended Successfully");

            fs.rename('sample.txt','newSample.txt',(err)=>{
                if(err) throw err;
                console.log("Renamed");

                fs.unlink('newSample.txt',(err)=>{
                    if(err) throw err;
                    console.log("File Deleted");
                });
            });
        });
    });
});
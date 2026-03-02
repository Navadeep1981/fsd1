const http=require('http');
const url=require('url');
const fs=require('fs');

const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        fs.readFile('registration.html',(err,data)=>{
            if(err){
                res.writeHead(500);
                res.end('Error Loading file');
                return;
            }
            res.writeHead(200,{'content-type':'text/html'});
            res.write(data);
            res.end();
        });
    }

    else if(req.url.startsWith('/submit')){
        const queryData=url.parse(req.url,true).query;

        res.writeHead(200,{'content-type':'text/html'});

        res.write("<h2>Student Details</h2>");
        res.write("Name : "+queryData.name+"<br>");
        res.write("Roll No : "+queryData.rollno+"<br>");
        res.write("Section : "+queryData.section+"<br>");

        res.end();

    }
});

server.listen(3002,()=>{
    console.log("running at localhost:3002");
});
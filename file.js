const http=require('http');
const fs=require('fs');

http.createServer((req,resp)=>{
    fs.readFile('index.html',(err,data)=>{
        if(err){
            resp.writeHead(404,{'Content-Type':'text/html'});
            resp.write('<h1>Page Not Found</h1>');
        } else {
            resp.writeHead(200,{'Content-Type':'text/html'});
            resp.write(data);
        }
        
    
    
    });

     
}).listen(5900);

const http = require('http');
const url =require('url');
const server = http.createServer((req, res) => {
    let u =req.url;
    let d = url.parse(u, true);
    let queryObject=d.query;

    res.writeHead(200, {"Content-Type" : "application/json"});
    res.end(JSON.stringify({
        query:queryObject
    }))

});
const PORT =8000;
server.listen(PORT, "localhost" , () => {
    console.log("Server Running!  at localhost:",PORT);
})




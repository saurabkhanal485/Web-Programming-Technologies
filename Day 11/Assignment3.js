const f =require('fs')

const data ="This is hello from sample1 file";
f.writeFileSync("sample1.txt", data, "utf8");
console.log("DAta written successfully");




f.readFile("sample1.txt", "utf8", (err, data) => {
    if(err){
        console.log(err);
    }
    else {
        console.log(data);
    }
})
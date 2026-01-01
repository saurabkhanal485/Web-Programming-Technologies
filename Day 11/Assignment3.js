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

const f2 =require('fs');

const data2 ="Hello World";

f2.writeFileSync("sample2.txt", data2 , "utf8");

console.log("Data written successfully");


f2.readFile("sample2.txt" , "utf8", (err, data)=> {
    if(err) {
        console.log(err);
    }
    else {
        console.log(data);
    }
})

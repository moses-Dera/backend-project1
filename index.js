const fs = require('fs');

// read about express and using express and path module , display a register page that has firstName, lastName, email  and passWord

// fs.writeFile('obi.txt','I love rice', (pot)=>{
//     if (pot) {
//         throw pot
//     }
//     console.log("File written successfully")
// })

// fs.readFile('note.txt', (err,data)=>{
//     if (err) {
//         throw err
//     }

//     console.log(data.toString())
// })

// fs.appendFile('obi.txt'," \n and beans",(err)=>{
//     if (err) {
//         throw err
//     }
//     console.log("file content has been updated")
// })

// fs.unlink('obitxt',(err)=>{
//     if (err) {
//         throw err
//     }
//     console.log("file has been deleted")
// })

// const os = require('os');

// console.log(os.uptime() / 60 / 60)
// console.log(os.totalmem())
// console.log(os.freemem())

const http = require('http');
const path = require('path')

const server = http.createServer((req,res)=>{
    let filePath = ""

    if (req.url == "/") {
        filePath = path.join(__dirname, "docs", "index.html");
        fs.readFile(filePath, (err,data)=>{
            if (err) {
                return console.log(err)
            }

            res.end(data)
        })
    }else if (req.url == "/about") {
        filePath = path.join(__dirname, "docs", "about.html");
        fs.readFile(filePath, (err,data)=>{
            if (err) {
                return console.log(err)
            }

            res.end(data)
        })
    }

})


server.listen(3500,()=>{
    console.log("server is running on port 3500")
})
const app = express();
const path = require('path')
const port = 4900

app.use(express.static("docs"))

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{
    let filePath = path.join(__dirname, "docs", "index.html");
    res.sendFile(filePath)
})

app.get('/register',(req,res)=>{
    let filePath = path.join(__dirname, "docs", "register.html");
    res.sendFile(filePath)
})

app.post('/reg',(req,res)=>{
    let {fullName, email, gender, password, address } = req.body;

    let table = `
        <table border="1">
            <thead>
                <tr>
                    <th>FullName</th>
                    <th>Email</th>
                    <th>Password</th>
                    <th>Gender</th>
                    <th>Address</>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>${fullName}</td>
                    <td>${email}</td>
                    <td>${gender}</td>
                    <td>${password}</td>
                    <td>${address}</td>
                </tr>
            </tbody>
        </table>
    `
    res.send(table)
})

app.listen(port, ()=>{
    console.log(`server is running on port : ${port}`)
})
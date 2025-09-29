var express = require('express')

const SERVER_PORT = 8089
var app = express()

app.use("/test", express.static("./public"))
app.use(express.json())

app.use(express.urlencoded({extended: true}))

app.get("/", (req, res) => {
    res.status(201).send("<h1>Hello Express</h1>")
})

app.get("/home", (req, res) => {
    res.send("Home Page")
});

app.get("/users/:fname/:lname", (req, res) =>{
    const {fname, lname} = req.params
    res.send('Welcome ' + fname + " " + lname)
})

app.get('/user', (req, res) => {
    const { fnm, lnm } = req.query;

    if(!fnm || !lnm){
        return res.status(400).send("Please provide firstname and lastname as query parameters.");
    }

    res.send(fnm + " " + lnm);
});

app.get("/person", (req, res) => {
    const p = {
        pid: 1,
        pnm: "Henry Wagner",
        city: "Toronto"
    }

    res.json(p)
})

app.post("/person", (req, res) => {
    const p = {
        pid: 1,
        pnm: "Henry Wagner"
    }
    res.send(JSON.stringify(p))
})


app.post("/faculty", (req, res) => {
    let data = req.body;
    console.log("Received Data:", data);

    res.json({
        message: "Faculty data received successfully",
        received: data
    });
});

app.listen(SERVER_PORT, () => {
    console.log('Server running at http://localhost:${SERVER_PORT}/')
})
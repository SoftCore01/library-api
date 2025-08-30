import express from "express";

const app = express();
app.get('/', (req, res) => {
    res.send('Hello world');
});
app.listen(3000, (error) => {
    if (error)
        return console.log(error);
    console.log(`This application is running on port:${3000}`);
});

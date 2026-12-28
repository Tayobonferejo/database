const express = require("express");
const cors = require("cors")
const connectDB = require("./model");
const todoModel = require("./scheme")

const app = express();
app.use(cors());
app.use(express.json())
connectDB()

app.get("/get", (request, response) => {
    todoModel.find()
    .then(result => response.json(result))
    .catch(result => response.json(result))
})

app.put("/update/:id", (request,response) => {
    const {id} = request.params;
    todoModel.findByIdAndUpdate({_id: id}, {done: true})
    .then(result => response.json(result))
    .catch(err => response.json(err))
})

app.delete("/delete/:id", (request, response) => {
    const {id} = request.params;
    todoModel.findByIdAndDelete({_id: id})
    .then(result => response.json(result))
    .catch(error => response.json(err))
})
app.post("/add", (request, response) => {
    const task = request.body.task;
    todoModel.create(
        {
            task: task
        }
    ).then(result => response.json(result))
    .catch(error => response.json(error));
})

app.listen(3000, () => {
    console.log("server is Running")
})


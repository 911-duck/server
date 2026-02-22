import express, { json } from "express"
import fs from "fs/promises"
import path from "path"
import cors from "cors"
import { fileURLToPath } from "url"

const server = express()
const PORT = 3000

const __filename = fileURLToPath(import.meta.url)

const getFile = async (__filename,dir,file) => {
    let result = await fs.readFile(path.join(__filename,"..",dir,file), { encoding: 'utf8' })
    return JSON.parse(result)
}

const saveFile = async (__filename,dir,file,data) => {
    await fs.writeFile(path.join(__filename,"..",dir,file), data, { encoding: 'utf8' });
}

server.use(
    cors({
        origin: 'http://127.0.0.1:5500',
        methods: ['GET', 'POST', 'DELETE']
    })
)

server.use(json())

server.get("/USERS", async (req,res) => {
    let data = await getFile(__filename,"information","info.json")

    res.send(data)
})

server.get("/USERS/search", async (req,res) => {
    let name = req.query.name
    let city = req.query.city
    let age = req.query.age
    let data = await getFile(__filename,"information","info.json")

    let newData = data["USERS"]
    
    if  (name) { 
        newData = newData.filter(el => {
            return el.name.toLowerCase().includes(name.toLowerCase())
        })
    }

    if  (city) {
        newData = newData.filter(el => {
            return el.from.toLowerCase().includes(city.toLowerCase())
        })
    }

    if  (age) {
        newData = newData.filter(el => {
            return el.age == age
        })
    }

    res.send({ "USERS" : newData})
})

server.post("/USERS", async (req,res) => {
    let data = await getFile(__filename,"information","info.json")
    let obj = req.body

    obj.id = String(Number(data["USERS"][data["USERS"].length-1].id)+1)
    data["USERS"].push(obj)
    await saveFile(__filename,"information","info.json",JSON.stringify(data))

    console.log(data)

    res.send(data)
})

server.delete("/USERS/:id",async (req,res) => {
    let data = await getFile(__filename,"information","info.json")
    let id = req.params.id

    let i = data["USERS"].findIndex(el=>el.id == id)
    data["USERS"].splice(i,1)

    await saveFile(__filename,"information","info.json",JSON.stringify(data))

    res.send(data)
})

server.listen(PORT, (err) => {
    console.log("listen ",PORT)
    if (err) console.log(err)
})
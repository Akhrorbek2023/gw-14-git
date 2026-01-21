import express from "express"

const app = express()

let user = [
    {
        id : 1,
        name : "Joe",
        age : 10
    }
]

console.log()
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get('/', (req, res) => {
    res.status(200).json({msg: "Welcome"})
})


app.get('/user' , (req , res) => {
    try{
        res.status(200).json({data : user})
    }catch(err){
        res.status(500).json({msg : err})
    }
})






app.post('/user' , (req , res) => {

    try{
        const { name , age } = req.body

        if(!name || !age) {
            return res.status(400).json({msg : "Required"})
        }
    
        let newUser = {
            id  : user[user.length-1].id + 1,
            name ,
            age 
        }
    
        user.push(newUser)

        res.status(201).json({msg : "User is added"})
    }catch(err){
        res.status(500).json({msg : err})
    }
})

app.put('/user/:id' , (req , res) => {

    try{

        const { id } = req.params
        const { name , age } = req.body

        const index = user.findIndex(d => d.id == id)

        if(index === -1){
            return res.status(404).json({msg : "Not found"})
        }

        let updated = user[index]
    
        let newUser = {
            id : updated.id,
            name : name || updated.name,
            age : age || updated.age
        }
    
        user[index] = newUser

        res.status(201).json({msg : "Updated"})
    }catch(err){
        res.status(500).json({msg : err})
    }
})

app.delete('/user/:id' , (req , res) => {

    try{

        const { id } = req.params
       

        const index = user.findIndex(d => d.id == id)

        if(index === -1){
            return res.status(404).json({msg : "Not found"})
        }

        user.splice(index, 1)

        res.status(201).json({msg : "deleted"})
    }catch(err){
        res.status(500).json({msg : err})
    }
})

const PORT = 1234

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})

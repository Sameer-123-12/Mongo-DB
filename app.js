import express from 'express';
import { MongoClient } from 'mongodb';

const app = express();
const PORT = 3000;


const url = 'mongodb://localhost:27017';
const dbName = 'students';

const client = new MongoClient(url);

app.use(express.json());
app.set('view engine', 'ejs');

app.get('/data',async (req,res) => {
    try{
       await client.connect();
       console.log("Connected Successfully");

       const db = client.db(dbName);
       const collection = db.collection('studentData');

       const data = await collection.find({}).toArray();
       res.render('index', {students: data})

    }catch(error){
        console.log(error);
        res.status(500).send({error: "An error occured"});
    }
});

app.listen(PORT,()=>{
     console.log(`Server is running on http://localhost:${PORT}`);
})
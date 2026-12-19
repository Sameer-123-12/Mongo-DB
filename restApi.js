import express from 'express';
import { MongoClient } from 'mongodb';

const app = express();
const PORT = 3000;

app.set("view engine" , "ejs");

const url = 'mongodb://localhost:27017';
const dbName = 'students';

const client = new MongoClient(url);

let db;

async function connectToDB() {
    await client.connect();
    console.log("Connected successfully");
    db = client.db(dbName);
}

app.get('/api',async (req,res) => {
    await connectToDB();
    const data = await db.collection('studentData').find({}).toArray();
    res.json(data);
})
app.get('/ui', async (req, res) => {
    await connectToDB(); // Ensure DB connection
    const data = await db.collection('studentData').find({}).toArray();
    res.render('index', { students: data });
});
app.listen(PORT,()=>{
     console.log(`Server is running on http://localhost:${PORT}`);
})
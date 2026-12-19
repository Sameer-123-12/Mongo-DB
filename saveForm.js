import express from 'express';
import { MongoClient } from 'mongodb';

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(express.static('public'));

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
    //await connectToDB();
    const data = await db.collection('studentData').find({}).toArray();
    res.json(data);
})

// app.post('/add-student', async (req,res)=>{
//     const student = req.body;
//     await db.collection('studentData').insertOne(student);
//     res.send(`<h3>Student Added Successfully</h3><a href='/form.html'>Go Back</a>`);
// })

app.post('/add-student', async (req, res) => {
    const { name, age, course} = req.body;

    //Basic validation
    if (!name || !age || !course) {
        return res.status(400).json({ error: 'Please provide name, age, and course' });
    }

    // Insert the new student into the database
    const result = await db.collection('studentData').insertOne({ name, age, course });

    res.status(201).json({
        message: 'Student added successfully',
        studentId: result.insertedId
    })
});

app.listen(PORT, async()=>{
    await connectToDB();
     console.log(`Server is running on http://localhost:${PORT}`);
})
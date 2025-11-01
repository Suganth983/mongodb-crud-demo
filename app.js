// app.js
const { MongoClient } = require("mongodb");

// Connection URL
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

// Database and collection names
const dbName = "college";
const collectionName = "students";

async function main() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    // 1️⃣ CREATE
    const student = { name: "Suganth", age: 21, course: "CSE" };
    await collection.insertOne(student);
    console.log("🟢 Student added:", student);

    // 2️⃣ READ
    const students = await collection.find().toArray();
    console.log("🟡 All Students:", students);

    // 3️⃣ UPDATE
    await collection.updateOne({ name: "Suganth" }, { $set: { age: 22 } });
    console.log("🟣 Updated Suganth’s age to 22");

    // 4️⃣ DELETE
    await collection.deleteOne({ name: "Suganth" });
    console.log("🔴 Deleted student Suganth");
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
    console.log("✅ Connection closed");
  }
}

main(); // <-- ✅ This line must be at the bottom!

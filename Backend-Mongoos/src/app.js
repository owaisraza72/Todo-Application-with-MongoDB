// oops k 4 pillar hote hen
// 1.Encapsulation,
// 2.Abstraction,
// 3.Inheritance,
// 4. Polymorphism

const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const mongoos = require("mongoose");
const { User } = require("./model/userSchema");
const { connectDB } = require("./config/database");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());

// =========================== MongoDB Connection Setup ===========================
// const url = `mongodb+srv://owaisraza:mongodb123@cluster.2bm3fhl.mongodb.net/`;
// const client = new MongoClient(url);

// // Database Name
// const dbName = "smitBackend";

// async function main() {
//   // Use connect method to connect to the server
//   await client.connect();
//   console.log("Connected successfully to server");
//   const db = client.db(dbName);
//   const collection = db.collection("mongodb");

//   // the following code examples can be pasted here...

//   //  ==================================================================== Inserting Documents ===================================================================
//   // ================================== agr koi document  single document Insert  krna ho to "insertOne" use hoga ==================================
//   // ================================== or multiple insert krna ho to "insertMany" use krna hota h ================================================
//   // const insertResult = await collection.insertMany([
//   //   {
//   //     name: "Ali Khan",
//   //     class: "3rd Standard",
//   //     roll_no: 12,
//   //     dob: "2015-04-10",
//   //     age: 10,
//   //   },
//   //   {
//   //     name: "Ayesha Siddiqui",
//   //     class: "3rd Standard",
//   //     roll_no: 07,
//   //     dob: "2015-09-22",
//   //     age: 10,
//   //   },
//   //   {
//   //     name: "Muhammad Asif",
//   //     class: "3rd Standard",
//   //     roll_no: 21,
//   //     dob: "2015-01-06",
//   //     age: 10,
//   //   },
//   // ]);

//   //  ==================================================================== Find/Fecth/Get Documents ===================================================================
//   // ================================== agr koi document  single document find  krna ho to "findOne" use hoga ==================================
//   // ================================== or multiple find krna ho to "findMany" use krna hota h ================================================

//   const findOneResult = await collection.findOne({
//     _id: new ObjectId("693168cf226ecf899bb1b87d"),
//   });
//   const findResult = await collection.find({ age: 10 }).toArray();
//   console.log("Found documents =>", findResult);

//   //  ==================================================================== Delete Documents ===================================================================
//   // ================================== agr koi document  single document delete  krna ho to "deleteOne" use hoga ==================================
//   // ================================== or multiple delete krna ho to "deleteMany" use krna hota h ================================================

//   // const deleteResult = await collection.deleteMany({ roll_no: 12 });
//   // console.log("Deleted document =>", deleteResult);

//   //  ==================================================================== Update Documents ===================================================================
//   // ================================== agr koi document  single document update  krna ho to "updateOne" use hoga ==================================
//   // ================================== or multiple update krna ho to "updateMany" use krna hota h ================================================
//   // ismein jab id se delete krogai to ObjectId use krna hota h or objectId k sath new lagana hota h warna error aata h kyunke y class h
//   // id string mein hoti h or mongodb usay ObjectId mein convert krta h isliye new ObjectId lagana parta h

//   //  y convension h k update mein 1 first filter lagta h or 2nd update operation lagta h
//   // updateMany mein jab multiple user ko same value update krni hoto  arrays mein "[$in]" use krte h or  multiple id deta h then "$set" lga kr value update krte h
//   // const updateResult = await collection.updateMany(
//   //         {
//   //       _id: {
//   //         $in: [
//   //           new ObjectId("693168cf226ecf899bb1b87d"),
//   //           new ObjectId("69336bb4d7db02703cf4c986"),
//   //         ],
//   //       },
//   //     },
//   //     {
//   //       $set: {
//   //         // name: " Ali",
//   //         age: 19,
//   //         course: "Cyber Security",
//   //       },
//   //     },
//   // );

//   //  ==================================================================== Update Documents ===================================================================
//   // ======================= NOTE ==============
//   // 1) Single document update → updateOne()
//   // 2) Multiple documents update (same update) → updateMany()
//   // 3) Multiple different updates → bulkWrite()  (recommended for multiple operations)
//   // 4) MongoDB _id string hoti hai → isliye ALWAYS new ObjectId() use karna hota hai.

//   // ================================= BULK WRITE EXAMPLE =================================
//   // bulkWrite() tab use hota hai jab multiple documents ko different-different values se update karna ho
//   // Har ek object ke andar ek operation hota hai: updateOne, deleteOne, insertOne, etc.

//   // Niche code sirf update operations ka bulkWrite example hai.

//   const updateResult = await collection.bulkWrite([
//     {
//       updateOne: {
//         filter: {
//           _id: new ObjectId("693168cf226ecf899bb1b87d"), // first document
//         },
//         update: {
//           $set: {
//             name: " Mehak",
//             age: 19,
//             course: "Cyber Security",
//           },
//         },
//       },
//     },
//     {
//       updateOne: {
//         filter: {
//           _id: new ObjectId("6931b9adcd3e58c6ac26469c"), // second document
//         },
//         update: {
//           $set: {
//             name: " Haris",
//             age: 24,
//             course: "MS Office",
//           },
//         },
//       },
//     },
//     {
//       updateOne: {
//         filter: {
//           _id: new ObjectId("69336c33b2e1ab15cee17321"), // third document
//         },
//         update: {
//           $set: {
//             name: " Sumair",
//             age: 20,
//             course: "Mern Stack Development",
//           },
//         },
//       },
//     },
//   ]);

//   // ================================= END =================================

//   console.log("Deleted document =>", updateResult);

//   return "done.";
// }

// main().then(console.log).catch(console.error);
// // .finally(() => client.close());

//  =========================== Mongoose Connection Setup ===========================
// =========================== get routes ===========================
app.get("/getTodo", async (req, res) => {
  try {
    const todos = await User.find({});
    res.send({ message: "Todos fetched successfully", todos });
  } catch (error) {
    res.send({ message: "Error fetching todos", error });
  }
});

// =========================== post routes ===========================
app.post("/addTodo", async (req, res) => {
  try {
    const data = req.body;

    const todos = await User(data);

    await todos.save();

    res.send({ message: "Todo created successfully", todos });
  } catch (error) {
    res.send({ message: "Error creating todo", error });
  }
});

// =========================== delete routes ===========================

app.delete("/deleteTodo/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const todos = await User.deleteOne({ _id: new ObjectId(id) });
    res.send({ message: "todos deleted successfully", todos });
  } catch (error) {
    res.send({ message: "Error deleting todos", error });
  }
});

app.put("/updateTodo/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { text } = req.body;
    const todos = await User.updateOne(
      { _id: new ObjectId(id) },
      { $set: { text } }
    );

    res.send({ message: "todos updated successfully", todos });
  } catch (error) {
    res.send({ message: "Error updating todos", error });
  }
});

connectDB()
  .then(() => {
    console.log("MongoDB connected using Mongoose");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB:", err);
  });

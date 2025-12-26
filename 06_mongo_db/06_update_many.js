const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";
const dbName = "PESU";

MongoClient.connect(url)
  .then((client) => {
    const db = client.db(dbName);
    const collection = db.collection("student");

    return collection
      .updateMany({}, { $set: { college: "PESU" } })
      .then((res) => {
        console.log(
          `Matched: ${res.matchedCount} Modified: ${res.modifiedCount}`,
        );
        return client.close();
      });
  })
  .catch((err) => {
    console.error("An error occurred:", err);
  });

// MongoClient.connect(url)
//   .then((client) => {
//     const db = client.db(dbName);
//     const collection = db.collection("student");

//     return collection
//       .updateMany({}, { $unset: { college: "PESU" } })
//       .then((res) => {
//         console.log(
//           `Matched: ${res.matchedCount} Modified: ${res.modifiedCount}`
//         );
//         return client.close();
//       });
//   })
//   .catch((err) => {
//     console.error("An error occurred:", err);
//   });

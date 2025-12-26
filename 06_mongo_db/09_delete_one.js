const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";
const dbName = "PESU";

MongoClient.connect(url)
  .then((client) => {
    const db = client.db(dbName);
    const collection = db.collection("student");
    const query = { name: "Kishan" };

    return collection.deleteOne(query).then((res) => {
      console.log("Deleted:", res.deletedCount);
      return client.close();
    });
  })
  .catch((err) => {
    console.error("An error occurred:", err);
  });

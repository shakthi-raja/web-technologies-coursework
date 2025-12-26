const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";
const dbName = "PESU";

MongoClient.connect(url)
  .then((client) => {
    const db = client.db(dbName);
    const collection = db.collection("student");
    const docs = [
      { name: "SR", USN: "111" },
      { name: "Sunil", USN: "222" },
      { name: "Kishan", USN: "333" },
    ];

    return collection.insertMany(docs).then((res) => {
      console.log(`${res.insertedCount} documents inserted.`);
      return client.close();
    });
  })
  .catch((err) => {
    console.error("An error occurred:", err);
  });

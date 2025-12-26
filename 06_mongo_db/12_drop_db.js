const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";
const dbName = "PESU";

MongoClient.connect(url)
  .then((client) => {
    const db = client.db(dbName);

    return db.dropDatabase().then(() => {
      console.log("Database dropped");
      return client.close();
    });
  })
  .catch((err) => {
    console.error("An error occurred:", err);
  });

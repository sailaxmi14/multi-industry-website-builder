
import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { EJSON } from "bson";

dotenv.config();

const backupDatabase = async () => {
  let connection;

  try {
    connection = await mongoose.createConnection(
      process.env.MONGO_URI,
      { dbName: "MultiIndustryWebsiteBuilderDB" }
    ).asPromise();

    console.log("Connected database:", connection.name);

    const collections = await connection.db
      .listCollections()
      .toArray();

    const backupData = {
      database: connection.name,
      createdAt: new Date(),
      collections: {}
    };

    for (const item of collections) {
      const name = item.name;

      const documents = await connection.db
        .collection(name)
        .find({})
        .toArray();

      backupData.collections[name] = documents;

      console.log(`${name}: ${documents.length} documents`);
    }

    const folder = path.join(process.cwd(), "backups");

    fs.mkdirSync(folder, { recursive: true });

    const filename = `destination-backup-${Date.now()}.json`;

    const backupPath = path.join(folder, filename);

    fs.writeFileSync(
      backupPath,
      EJSON.stringify(backupData, null, 2, { relaxed: false })
    );

    console.log("Backup completed successfully!");
    console.log("Saved at:", backupPath);

  } catch (error) {
    console.error("Backup failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (connection) {
      await connection.close();
    }
  }
};

backupDatabase();

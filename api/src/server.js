import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

export async function start() {
  const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/golfbets";
  await mongoose.connect(mongoUri);
  app.locals.db = mongoose.connection;

  app.listen(port, () => {
    console.log(`API listening on port ${port}`);
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  start().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

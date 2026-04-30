import "dotenv/config";
import mongoose from "mongoose";
import { createApp } from "./app.js";
import { getEnvNumber, getEnvString } from "./env.js";

const port = getEnvNumber("PORT", 4000);
const mongoUri = getEnvString("MONGODB_URI");
const corsOrigin = getEnvString("CORS_ORIGIN", "http://localhost:5173");

await mongoose.connect(mongoUri);

const app = createApp({ corsOrigin });
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on :${port}`);
});


import connectMongoose from "./config/database.config.js";
import app from "./app.js";
import chalk from "chalk";
import "dotenv/config";

const port = Number(process.env.PORT) || 5000;

(async () => {
  await connectMongoose();
  app.listen(port, () => {
    console.log(chalk.bgGreen(chalk.black(`app is running on port ${port}`)));
  });
})();

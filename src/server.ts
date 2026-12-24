import { app } from "./app.js";
import env from "./config/env.config.js";
import { checkFiles } from "./utility/logs.utility.js";

const { port } = env;

const startServer = () => {
  checkFiles();
  app.listen(port, () => {
    console.log(`App is running on port: ${port}`);
  });
};

startServer();

import { app } from "./app";
import { env } from "./config/env";
import { sequelize } from "./config/database";
import "./models";

async function start() {
  await sequelize.authenticate();
  await sequelize.sync();

  app.listen(env.port, () => {
    process.stdout.write(`Server running on port ${env.port}\n`);
  });
}

start().catch((e) => {
  process.stderr.write(String(e) + "\n");
  process.exit(1);
});

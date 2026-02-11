import express from "express";
import { ForeignKeyConstraintError, ValidationError } from "sequelize";
import routes from "./routes";

export const app = express();

app.use(express.json());
app.use(routes);

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (err instanceof ForeignKeyConstraintError) {
    return res.status(400).json({ message: "Invalid reference" });
  }
  if (err instanceof ValidationError) {
    return res.status(400).json({ message: "Validation error" });
  }
  return res.status(500).json({ message: "Internal server error" });
});

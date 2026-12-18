import cors from "cors";
import express, { Request } from "express";
import { pgStackExpressMiddleware } from "@pgstack-io/drizzle";

import { todosRouter } from "./todos.router";

const app = express();
const port = 4001;

app.use(express.json());
app.use(cors());

app.use(
  pgStackExpressMiddleware((req: Request) => ({
    userId: (req as any).user?.id || 1,
    endpoint: req.url,
    params: req.body,
  }))
);
app.use("/", todosRouter);

app.listen(port, (): void => {
  console.log(`Server is running on port ${port}`);
});

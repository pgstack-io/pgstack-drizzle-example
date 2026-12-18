import { eq } from "drizzle-orm";
import { Request, Response } from "express";

import { db } from "./db";
import { todos as todosTable } from "./schema";

export const todos = async (_req: Request, res: Response): Promise<void> => {
  const data = await db.select().from(todosTable);
  res.status(200).json(data);
};

export const todo = async (req: Request, res: Response): Promise<void> => {
  const { task } = req.body;
  const [todo] = await db.insert(todosTable).values({ task, isCompleted: false }).returning();
  res.status(201).json({ message: "Todo added", todo });
};

export const complete = async (req: Request, res: Response): Promise<void> => {
  const id: number = parseInt(req.body?.id);

  const [todo] = await db.select().from(todosTable).where(eq(todosTable.id, id));
  if (todo) {
    await db.update(todosTable).set({ isCompleted: !todo.isCompleted }).where(eq(todosTable.id, id));
    res.status(200).json({ message: `Todo changed to ${!todo.isCompleted}` });
  } else {
    res.status(404).json({ message: "No Todo found" });
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  const id: number = parseInt(req.params?.id);

  const [todo] = await db.select().from(todosTable).where(eq(todosTable.id, id));
  if (todo) {
    await db.delete(todosTable).where(eq(todosTable.id, id));
    res.status(204).send();
  } else {
    res.status(404).json({ message: "No Todo found" });
  }
};

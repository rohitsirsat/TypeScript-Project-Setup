import { Request, Response } from "express";
import { Todo, todoValidationSchema } from "../../validations/todo.schema.js";

class TodoController {
  private _db: Todo[];

  constructor() {
    this._db = [];
  }

  public handleGetAllTodos(req: Request, res: Response) {
    const todos = this._db;
    return res.json({ todos });
  }

  public async handleInsertTodo(req: Request, res: Response) {
    try {
      const unValidated = req.body;
      const validationResult =
        await todoValidationSchema.parseAsync(unValidated);
      this._db.push(validationResult);
      return res.status(201).json({
        message: "Todo item created successfully",
        todo: validationResult,
      });
    } catch (error) {
      return res.status(400).json({ error });
    }
  }
}

export default TodoController;

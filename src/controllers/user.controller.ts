import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto";

const service = new UserService();

export class UserController {
  getAll = (req: Request, res: Response) => {
    return res.json(service.getAllUsers());
  };

  getById = (req: Request, res: Response) => {
    try {
      const user = service.getUserById(req.params.id);
      return res.json(user);
    } catch (err) {
      return res.status(404).json({ error: "User not found" });
    }
  };

  create = (req: Request, res: Response) => {
    const parsed = CreateUserDTO.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);

    try {
      const user = service.createUser(parsed.data);
      return res.status(201).json(user);
    } catch (err: any) {
      if (err.message === "ID_EXISTS") return res.status(409).json({ error: "ID already exists" });
      if (err.message === "EMAIL_EXISTS") return res.status(409).json({ error: "Email already exists" });
      if (err.message === "USERNAME_EXISTS") return res.status(409).json({ error: "Username already exists" });
      return res.status(500).json({ error: "Internal error" });
    }
  };

  update = (req: Request, res: Response) => {
    const parsed = UpdateUserDTO.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);

    try {
      const user = service.updateUser(req.params.id, parsed.data);
      return res.json(user);
    } catch (err: any) {
      if (err.message === "USER_NOT_FOUND") return res.status(404).json({ error: "User not found" });
      if (err.message === "EMAIL_EXISTS") return res.status(409).json({ error: "Email exists" });
      if (err.message === "USERNAME_EXISTS") return res.status(409).json({ error: "Username exists" });
      return res.status(500).json({ error: "Internal error" });
    }
  };

  delete = (req: Request, res: Response) => {
    try {
      service.deleteUser(req.params.id);
      return res.status(204).send();
    } catch (err) {
      return res.status(404).json({ error: "User not found" });
    }
  };
}


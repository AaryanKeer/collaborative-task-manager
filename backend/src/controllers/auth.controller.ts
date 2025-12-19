import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { RegisterDto, LoginDto } from "../dtos/auth.dto";

const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response) {
    const data = RegisterDto.parse(req.body);
    const user = await authService.register(
      data.name,
      data.email,
      data.password
    );
    res.status(201).json(user);
  }

  async login(req: Request, res: Response) {
  const data = LoginDto.parse(req.body);
  const result = await authService.login(data.email, data.password);
  res.json(result);
}

}

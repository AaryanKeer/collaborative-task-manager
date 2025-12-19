import { UserRepository } from "../repositories/user.repository";

export class UserService {
  private repo = new UserRepository();

  getProfile(userId: string) {
    return this.repo.findById(userId);
  }

  updateProfile(userId: string, name: string) {
    return this.repo.updateName(userId, name);
  }
}

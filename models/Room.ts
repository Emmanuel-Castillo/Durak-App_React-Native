import { Game } from "./Game";
import { User } from "./User";

export class Room {
  id: string;
  hostId: string;
  name: string;
  users: User[];
  game: Game | null;

  constructor(partial?: Partial<Room>) {
    this.id = partial?.id || "";
    this.hostId = partial?.hostId || "";
    this.name = partial?.name || "";
    this.users = partial?.users || [];
    this.game = partial?.game || null;
  }
}

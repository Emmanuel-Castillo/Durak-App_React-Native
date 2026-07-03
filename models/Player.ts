import { Card } from "./Card";
import { User } from "./User";

export enum PLAYER_ROLE {
  FIRST_ATTACKER,
  ATTACKER,
  DEFENDER,
  INACTIVE,
}

export class Player {
  user: User;
  hand: Card[];
  role: PLAYER_ROLE;
  nextPlayerUserId: string;

  constructor(partial?: Partial<Player>) {
    this.user = partial?.user || new User();
    this.hand = partial?.hand || [];
    this.role = partial?.role || PLAYER_ROLE.INACTIVE;
    this.nextPlayerUserId = partial?.nextPlayerUserId || "";
  }
}

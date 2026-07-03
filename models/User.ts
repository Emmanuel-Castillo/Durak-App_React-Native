import { SUITS } from "@/constants/suits";
import { generateRandomId } from "@/lib/randomIdGenerator";

export class User {
  id: string;
  username: string;
  avatar: string | null;
  suit: string;

  constructor(partial?: Partial<User>) {
    this.id = partial?.id || generateRandomId(6);
    this.username = partial?.username || "Guest";
    this.avatar = partial?.avatar || null;
    this.suit = partial?.suit || SUITS[0];
  }

  setAvatar(avatar: string | null) {
    this.avatar = avatar;
  }

  setUsername(username: string) {
    this.username = username;
  }

  toggleSuit() {
    const currentIndex = SUITS.indexOf(this.suit);
    const nextIndex = (currentIndex + 1) % SUITS.length;
    this.suit = SUITS[nextIndex];
  }
}

import { Card, PlayedCards } from "./Card";
import { Player } from "./Player";

export enum GAME_STATE {
  IDLE,
  FIRST_MOVE,
  COUNTER,
  END_TURN,
  DEFENDING,
  ENDED,
}

export class Game {
  deck: Card[];
  tsarCard: Card | null;
  players: Player[];
  playedCards: PlayedCards[];
  gameState: GAME_STATE;
  turn: number;
  winners: Player[];

  constructor(partial?: Partial<Game>) {
    this.deck = partial?.deck || [];
    this.tsarCard = partial?.tsarCard || null;
    this.players = partial?.players || [];
    this.playedCards = partial?.playedCards || [];
    this.gameState = partial?.gameState || GAME_STATE.IDLE;
    this.turn = partial?.turn || 0;
    this.winners = partial?.winners || [];
  }
}

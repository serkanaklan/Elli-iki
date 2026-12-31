
import { Card } from "@/src/types/game.types";
import { calculateScore } from "./score";

const hand: Card[] = [
  { suit: "hearts", rank: "A", value: 11 },
  { suit: "clubs", rank: "6", value: 6 },
  { suit: "diamonds", rank: "8", value: 8 }
];

console.log("Oyuncu puanı:", calculateScore(hand));

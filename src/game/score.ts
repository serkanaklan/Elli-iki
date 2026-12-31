
import { Card } from "@/src/types/game.types";

export function calculateScore(cards: Card[]): number {
  let total = 0;
  let aceCount = 0;

  for (const card of cards) {
    total += card.value;

    if (card.rank === "A") {
      aceCount++;
    }
  }

  while (total > 21 && aceCount > 0) {
    total -= 10;
    aceCount--;
  }

  return total;
}

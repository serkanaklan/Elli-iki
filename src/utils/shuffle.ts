
import { Card } from "@/src/types/game.types";

export function shuffleDeck(deck: Card[]): Card[] {
    // spread operatorü 
  const shuffled = [...deck];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(
      Math.random() * (i + 1)
    );
    //Destructuring ile yer değiştirme
    [shuffled[i], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[i]
    ];
  }

  return shuffled;
}



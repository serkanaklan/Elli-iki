import type { Card } from "../../types/game.types";
import { createDeck } from "../../game/deck";
import { shuffleDeck } from "../../utils/shuffle";
import { calculateScore } from "../../game/score";

export interface GameState {
  deck: Card[];
  playerCards: Card[];
  dealerCards: Card[];
  status:
    | "playing"
    | "player-won"
    | "dealer-won"
    | "draw"
    | "bust";
}

export function startGame(): GameState {
  const deck = shuffleDeck(createDeck());

  const playerCards = [deck.pop()!, deck.pop()!];
  const dealerCards = [deck.pop()!, deck.pop()!];

  const game: GameState = {
    deck,
    playerCards,
    dealerCards,
    status: "playing",
  };

  // Başlangıçta doğal Blackjack kontrolü
  const playerBlackjack =
    playerCards.length === 2 &&
    calculateScore(playerCards) === 21;

  const dealerBlackjack =
    dealerCards.length === 2 &&
    calculateScore(dealerCards) === 21;

  if (playerBlackjack && dealerBlackjack) {
    game.status = "draw";
  } else if (playerBlackjack) {
    game.status = "player-won";
  } else if (dealerBlackjack) {
    game.status = "dealer-won";
  }

  return game;
}

export function hit(game: GameState): GameState {
  if (game.status !== "playing") return game;

  const deck = [...game.deck];
  const card = deck.pop();

  if (!card) return game;

  const playerCards = [...game.playerCards, card];
  const score = calculateScore(playerCards);

  return {
    ...game,
    deck,
    playerCards,
    status: score > 21 ? "bust" : "playing",
  };
}

export function stand(game: GameState): GameState {
  if (game.status !== "playing") return game;

  const deck = [...game.deck];
  const dealerCards = [...game.dealerCards];

  // Krupiye 17 ve üzerine ulaşana kadar kart çeker.
  while (
    calculateScore(dealerCards) < 17 &&
    deck.length > 0
  ) {
    dealerCards.push(deck.pop()!);
  }

  const playerScore = calculateScore(game.playerCards);
  const dealerScore = calculateScore(dealerCards);

  let status: GameState["status"];

  if (dealerScore > 21 || playerScore > dealerScore) {
    status = "player-won";
  } else if (playerScore < dealerScore) {
    status = "dealer-won";
  } else {
    status = "draw";
  }

  return {
    ...game,
    deck,
    dealerCards,
    status,
  };
}

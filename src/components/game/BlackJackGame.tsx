
"use client";

import type { Card } from "../../types/game.types";

import {
  startGame,
  hit,
  stand,
} from "../game/blackjackgamesturcture";

import type { GameState } from "../game/blackjackgamesturcture";
import { calculateScore } from "../../game/score";
import { useState, useEffect, useRef } from "react";
import ConfirmDialog from "../ui/dialog_widget";

const INITIAL_BALANCE = 500;
const INITIAL_BET = 100;
const MIN_BET = 50;
const BET_STEP = 50;

function PlayingCard({ card }: { card: Card }) {
  const symbols = {
    hearts: "♥",
    diamonds: "♦",
    clubs: "♣",
    spades: "♠",
  };

  const isRed =
    card.suit === "hearts" || card.suit === "diamonds";

  return (
    <div className={`playing-card ${isRed ? "red-card" : ""}`}>
      <span>{card.rank}</span>
      <span>{symbols[card.suit]}</span>
    </div>
  );
}

export default function BlackjackTable() {
  const [game, setGame] = useState<GameState | null>(null);

  const [balance, setBalance] = useState(
    INITIAL_BALANCE - INITIAL_BET
  );

  const [bet, setBet] = useState(INITIAL_BET);

  const [showResultDialog, setShowResultDialog] = useState(false);
  const [showFundsDialog, setShowFundsDialog] = useState(false);

  const roundSettled = useRef(false);

  // Oyunu yalnızca tarayıcıda başlat.
  useEffect(() => {
    setGame(startGame());
  }, []);

  function handleHit() {
    setGame((currentGame) => {
      if (!currentGame || currentGame.status !== "playing") {
        return currentGame;
      }

      return hit(currentGame);
    });
  }

  function handleStand() {
    setGame((currentGame) => {
      if (!currentGame || currentGame.status !== "playing") {
        return currentGame;
      }

      return stand(currentGame);
    });
  }

  function increaseBet() {
    if (!game || game.status === "playing") return;

    setBet((currentBet) => {
      const nextBet = currentBet + BET_STEP;

      if (nextBet > balance) return currentBet;

      return nextBet;
    });
  }

  function decreaseBet() {
    if (!game || game.status === "playing") return;

    setBet((currentBet) =>
      Math.max(MIN_BET, currentBet - BET_STEP)
    );
  }

  function handleRestart() {
    if (balance < bet) {
      setShowResultDialog(false);
      setShowFundsDialog(true);
      return;
    }

    setBalance((currentBalance) => currentBalance - bet);

    roundSettled.current = false;
    setShowResultDialog(false);
    setGame(startGame());
  }

  // Tur tamamlandığında bakiyeyi hesapla.
  useEffect(() => {
    if (!game || game.status === "playing") return;
    if (roundSettled.current) return;

    roundSettled.current = true;

    if (game.status === "player-won") {
      setBalance((currentBalance) => currentBalance + bet * 2);
    } else if (game.status === "draw") {
      setBalance((currentBalance) => currentBalance + bet);
    }

    setShowResultDialog(true);
  }, [game, bet]);

  // Oyun henüz tarayıcıda başlatılmadı.
  if (!game) {
    return (
      <main className="game-container">
        <p>Oyun hazırlanıyor...</p>
      </main>
    );
  }

  const playerScore = calculateScore(game.playerCards);
  const dealerScore = calculateScore(game.dealerCards);

  const isFinished = game.status !== "playing";

  const messages: Record<GameState["status"], string> = {
    "playing": "Sıra sende!",
    "player-won": "Kazandın!",
    "dealer-won": "Krupiye kazandı!",
    "draw": "Berabere!",
    "bust": "21'i geçtin. Kaybettin!",
  };

  const resultTitle =
    game.status === "player-won"
      ? "KAZANDIN!"
      : game.status === "draw"
        ? "BERABERE!"
        : "KAYBETTİN!";

  const resultDescription =
    game.status === "player-won"
      ? `Tebrikler! ${bet * 2} birim bakiyene eklendi.`
      : game.status === "draw"
        ? `${bet} birimlik bahsin iade edildi.`
        : game.status === "bust"
          ? "21 puanı geçtin. Bu eli kaybettin."
          : "Krupiye bu eli kazandı. Bahsini kaybettin.";

  return (
    <main className="game-container">
      <header className="game-header">
        <h1>BLACKJACK</h1>
        <p>21'e ulaş, krupiyeyi yen.</p>
      </header>

      <section className="game-table">
        <div className="dealer-area">
          <h2>KRUPİYE</h2>

          <div className="cards">
            {game.dealerCards.map((card) => (
              <PlayingCard
                card={card}
                key={`${card.suit}-${card.rank}`}
              />
            ))}
          </div>

          <p>PUAN: {isFinished ? dealerScore : "?"}</p>
        </div>

        <div className="table-divider" />

        <div className="player-area">
          <h2>OYUNCU</h2>

          <div className="cards">
            {game.playerCards.map((card) => (
              <PlayingCard
                card={card}
                key={`${card.suit}-${card.rank}`}
              />
            ))}
          </div>

          <p>PUAN: {playerScore}</p>
        </div>
      </section>

      <p className="game-message">{messages[game.status]}</p>

      <section className="game-controls">
        <div className="bet-info">
          <div>
            <span>BAKİYE</span>
            <strong>{balance}</strong>
          </div>

          <div>
            <span>BAHİS</span>
            <strong>{bet}</strong>
          </div>
        </div>

        <div className="bet-buttons">
          <button
            onClick={decreaseBet}
            disabled={!isFinished || bet <= MIN_BET}
          >
            AZALT -50
          </button>

          <button
            onClick={increaseBet}
            disabled={!isFinished || bet + BET_STEP > balance}
          >
            ARTIR +50
          </button>
        </div>

        <div className="action-buttons">
          {!isFinished ? (
            <>
              <button onClick={handleHit}>YENİ KART</button>
              <button onClick={handleStand}>BEKLE</button>
            </>
          ) : (
            <button
              onClick={handleRestart}
              disabled={balance < bet}
            >
              YENİ OYUN
            </button>
          )}
        </div>
      </section>

      <ConfirmDialog
        open={showResultDialog}
        title={resultTitle}
        description={resultDescription}
        onConfirm={handleRestart}
        onCancel={() => setShowResultDialog(false)}
      />

      <ConfirmDialog
        open={showFundsDialog}
        title="BAKİYEN YETERSİZ!"
        description="Yeni oyun başlatmak için yeterli bakiyen bulunmuyor."
        onConfirm={() => setShowFundsDialog(false)}
        onCancel={() => setShowFundsDialog(false)}
      />
    </main>
  );
}

export type Suit =
  | "hearts"
  | "diamonds"
  | "clubs"
  | "spades";



export type Rank = 
| "A" 
| "2"
| "3"
| "4"
| "5"
| "6"
| "7"
| "8"
| "9"
| "10"
| "J"
| "K"
| "Q" ;
export interface Card {
    suit : Suit;
    rank : Rank;
    value : number;

}
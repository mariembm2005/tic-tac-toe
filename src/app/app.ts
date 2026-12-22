import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  board: string[] = Array(9).fill("");
  currp: string = "X";
  winner: string | null = null;
  makemove(index: number) {
    if (!this.board[index] && !this.winner) {
      this.board[index] = this.currp;
      if (this.cw()) {
        this.winner = this.currp;
      }
      else {
        this.currp = this.currp === "X" ? "O" : "X";
      }
    }

  }
  cw(): boolean {
    const wc = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (var w of wc) {
      var cond = w;
      var c1 = this.board[cond[0]];
      var c2 = this.board[cond[1]];
      var c3 = this.board[cond[2]];
      if (c1 == this.currp && c2 == c1 && c3 == c2) {
        return true;
      }
    }
    return false;
  }
  resetGame() {
    this.board = Array(9).fill('');
    this.currp = 'X';
    this.winner = null;
  }
}

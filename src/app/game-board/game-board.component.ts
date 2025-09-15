import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-game-board',
  imports: [],
  templateUrl: './game-board.component.html',
  styleUrl: './game-board.component.css'
})
export class GameBoardComponent {
    @ViewChild('gameCanvas') canvasRef!: ElementRef <HTMLCanvasElement>;
    private ctx!: CanvasRenderingContext2D

    private point = 0;
    private foodX = 100;
    private foodY = 100;
    private snakeX = 200;
    private snakeY = 200;
    private direction: 'up' | 'down' | 'left' | 'right' = 'right';
    private snake: {x: number, y: number}[] = [];

    ngAfterViewInit(){
      const canvas = this.canvasRef.nativeElement; //Html
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      this.ctx = ctx;

      this.ctx.fillStyle = 'black';
      this.ctx.fillRect(200, 200, 20, 20);

      this.ctx.fillStyle = 'red';
      this.ctx.fillRect(this.foodX, this.foodY, 20, 20);

      window.addEventListener('keydown', (e) => {
        switch (e.key) {
          case 'ArrowUp': this.direction = 'up'; break;
          case 'ArrowDown': this.direction = 'down'; break;
          case 'ArrowLeft': this.direction = 'left'; break;
          case 'ArrowRight': this.direction = 'right'; break;
        }
      });

      this.snake = [{x: this.snakeX, y: this.snakeY}];

      setInterval(() => {
        this.draw();
      }, 200);
    }

    private draw() {
      this.ctx.clearRect(0, 0, 400, 400);


      switch (this.direction){
        case 'right': this.snakeX += 20; break;
        case 'left': this.snakeX -= 20; break;
        case 'up': this.snakeY -= 20; break;
        case 'down': this.snakeY += 20; break;
      }

      
      this.snake.unshift({x: this.snakeX, y: this.snakeY})
      
      if (this.snakeX == this.foodX && this.snakeY == this.foodY){
        

        this.foodX = Math.floor(Math.random()*20)*20;
        this.foodY = Math.floor(Math.random()*20)*20;
        this.point+=1;
        console.log("Találat! Pontok száma: ", this.point)
      }else{
        this.snake.pop();
      }

      //kirajzolás tömbből
      this.ctx.fillStyle = 'black';
      for (let part of this.snake){
        this.ctx.fillRect(part.x, part.y, 20, 20)
      }

      this.ctx.fillStyle = 'red';
      this.ctx.fillRect(this.foodX, this.foodY, 20, 20);
    }
}

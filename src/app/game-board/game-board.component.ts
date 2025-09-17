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

    private canvasWidth = 400;
    private canvasHeight = 400;

    private tileSize = 20;

    private point = 0;
    private foodX = 100;
    private foodY = 100;
    private snakeX = 200;
    private snakeY = 200;
    private direction: 'up' | 'down' | 'left' | 'right' = 'right';
    private snake: {x: number, y: number}[] = [];

    ngAfterViewInit(){
      const canvas = this.canvasRef.nativeElement;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      this.ctx = ctx;

      window.addEventListener('keydown', (e) => {
        switch (e.key) {
          case 'ArrowUp':
          case 'w':
          if (this.direction !== 'down') this.direction = 'up'; 
          break;
          case 'ArrowDown':
          case 's': 
          if (this.direction !== 'up') this.direction = 'down'; 
          break;
          case 'ArrowLeft': 
          case 'a':
          if (this.direction !== 'right') this.direction = 'left'; 
          break;
          case 'ArrowRight':
          case 'd':
          if (this.direction !== 'left') this.direction = 'right'; 
          break;
        }
      });

      //snake will be 2 long at start
      this.snake = [
        {x: this.snakeX, y: this.snakeY},
        {x: this.snakeX -this.tileSize, y: this.snakeY}
      ];

      setInterval(() => {
        this.draw();
      }, 200);
    }

    private draw() {
      this.ctx.fillStyle = '#ccffcc';
      this.ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);

      switch (this.direction){
        case 'right': this.snakeX += this.tileSize; break;
        case 'left': this.snakeX -= this.tileSize; break;
        case 'up': this.snakeY -= this.tileSize; break;
        case 'down': this.snakeY += this.tileSize; break;
      }

      //if we hit a wall, we return to the base
      if (this.snakeX < 0 || this.snakeX >= this.canvasWidth || this.snakeY < 0 || this.snakeY >= this.canvasHeight) {
        alert("Game Over!");
        this.resetGame();
        return;
      }

      //Add a new element to the beginning of the array
      this.snake.unshift({x: this.snakeX, y: this.snakeY})

      //If we hit ourselves, we return to the base
      for (let i = 1; i< this.snake.length; i++){
        if (this.snake[0].x === this.snake[i].x && this.snake[0].y === this.snake[i].y){
              alert("Game Over! You hit yourself!");
              this.resetGame();
              return;
        }
      }
      
      if (this.snakeX == this.foodX && this.snakeY == this.foodY){
        this.generateFoodPosition()
        this.point+=1;
      } else{
        this.snake.pop(); //Remove the last element from the array. (If we didn't eat)
      }

      //We use our 'snake' array. We draw our snake array.
      for (let i = 0; i < this.snake.length; i++) {
        const part = this.snake[i];

        if (i === 0) {
          // HEAD
          this.ctx.fillStyle = 'darkgreen';
          this.ctx.fillRect(part.x, part.y, this.tileSize, this.tileSize);

          // pixel-eyes
          this.ctx.fillStyle = 'white';

          if (this.direction === 'up') {
            this.ctx.fillRect(part.x + 4, part.y + 2, 4, 4);
            this.ctx.fillRect(part.x + this.tileSize - 8, part.y + 2, 4, 4);
          } else if (this.direction === 'down') {
            this.ctx.fillRect(part.x + 4, part.y + this.tileSize - 6, 4, 4);
            this.ctx.fillRect(part.x + this.tileSize - 8, part.y + this.tileSize - 6, 4, 4);
          } else if (this.direction === 'left') {
            this.ctx.fillRect(part.x + 2, part.y + 4, 4, 4);
            this.ctx.fillRect(part.x + 2, part.y + this.tileSize - 8, 4, 4);
          } else if (this.direction === 'right') {
            this.ctx.fillRect(part.x + this.tileSize - 6, part.y + 4, 4, 4);
            this.ctx.fillRect(part.x + this.tileSize - 6, part.y + this.tileSize - 8, 4, 4);
          }
        } else {
          // BODY
          this.ctx.fillStyle = 'limegreen';
          this.ctx.fillRect(part.x, part.y, this.tileSize, this.tileSize);
        }
      }


      //The food
      this.ctx.fillStyle = "red";
      this.ctx.beginPath();
      this.ctx.arc(
        this.foodX + this.tileSize / 2,
        this.foodY + this.tileSize / 2,
        this.tileSize / 2,
        0,
        Math.PI * 2
      );
      this.ctx.fill();


      //Our points subtitle on the canvas
      this.ctx.fillStyle = 'black';
      this.ctx.font = '16px Arial';
      this.ctx.fillText("Points: " + this.point, 10, 20);

    }

    private generateFoodPosition(){
      let newX: number;
      let newY: number;

      do{
        newX = Math.floor(Math.random() * this.tileSize) * this.tileSize;
        newY = Math.floor(Math.random() * this.tileSize) * this.tileSize;
      } while (this.snake.some(part => part.x === newX && part.y === newY));

        this.foodX = newX;
        this.foodY = newY;
    }


    private resetGame() {
      this.snakeX = 200;
      this.snakeY = 200;
      this.snake = [
        {x: this.snakeX, y: this.snakeY},
        {x: this.snakeX -this.tileSize, y: this.snakeY}
      ];
      this.point = 0;
      this.direction = 'right';
      this.foodX = Math.floor(Math.random() * this.tileSize) * this.tileSize;
      this.foodY = Math.floor(Math.random() * this.tileSize) * this.tileSize;
    }
}

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  width: 800,
  height: 600,
  backgroundColor: '#222',
  scene: { preload, create, update }
};

let score = 0, scoreText, timeLeft = 30, timeText;
let target;

const game = new Phaser.Game(config);

function preload() {
  const g = this.add.graphics();
  g.fillStyle(0xff4444, 1);
  g.fillCircle(20,20,20);
  g.generateTexture('target', 40, 40);
  g.destroy();
}

function create() {
  scoreText = this.add.text(16,16,'Puntos: 0',{fontSize:'20px', fill:'#fff'});
  timeText  = this.add.text(680,16,'Tiempo: 30',{fontSize:'20px', fill:'#fff'});

  spawnTarget.call(this);

  // Contador regresivo
  this.time.addEvent({ 
    delay:1000, 
    loop:true, 
    callback:()=>{
      timeLeft--; 
      timeText.setText('Tiempo: '+timeLeft);
      if(timeLeft<=0) gameOver.call(this);
    }
  });
}

function update() {}

function spawnTarget(){
  if(target) target.destroy();
  const x = Phaser.Math.Between(50, 750);
  const y = Phaser.Math.Between(80, 550);

  target = this.add.image(x,y,'target').setInteractive();

  target.on('pointerdown', ()=>{
    score+=10;
    scoreText.setText('Puntos: '+score);
    spawnTarget.call(this);
  });

  // Si no haces clic a tiempo, pierdes 2 segundos
  this.time.delayedCall(1500, ()=>{
    if(target && target.active){
      target.destroy();
      timeLeft = Math.max(0, timeLeft-2);
      timeText.setText('Tiempo: '+timeLeft);
      if(timeLeft>0) spawnTarget.call(this);
    }
  });
}

function gameOver(){
  if(target) target.destroy();
  this.add.text(400,300,'¡Fin del juego!\\nPuntuación: '+score,
    {fontSize:'28px', fill:'#fff', align:'center'}).setOrigin(0.5);
}
import * as Phaser from 'phaser';

export class DeckView{
    private rectangle: Phaser.GameObjects.Rectangle;
    private countText: Phaser.GameObjects.Text;

    constructor(
        scene: Phaser.Scene, 
        x:number, 
        y:number,
        private cardWidth: number = 180,
        private cardHeight: number = 260    
    ){
        this.rectangle = scene.add.rectangle(
            x, y, 
            this.cardWidth, this.cardHeight, 
            0x1b3a5c
        ).setStrokeStyle(1, 0x000000);
        
        this.countText = scene.add.text(x, y, '', {
            fontSize: '20px',
            color: '#ffffff'
        }).setOrigin(0.5);

        this.rectangle.setInteractive({ useHandCursor: true});
        this.rectangle.on('pointerdown', ()=> this.rectangle.emit('deck-clicked'));
    }

    render(remainingCards: number, canReload:boolean):void{
        this.countText.setText(`${remainingCards}`);
        this.rectangle.setAlpha(canReload ? 1:0.6);
    }

    onDeckClicked(callback: ()=>void):void{
        this.rectangle.on('deck-clicked', callback);
    }

    setLayoutPosition(x:number, y:number):void{
        this.rectangle.setPosition(x,y);
        this.countText.setPosition(x, y);
    }

    setLayoutSize(width:number, height:number):void{
        this.cardWidth = width;
        this.cardHeight = height;

        this.rectangle.setSize(width, height);

        if(this.rectangle.input){
            this.rectangle.input.hitArea.setTo(
                0, 0, width, height
            );
        }
        this.countText.setFontSize(`${Math.max(12, width *0.11)}px`);
    }

}
import * as Phaser from 'phaser';
import { CardView } from './CardView';
import { Weapon } from '../domain/Weapon';
import { CardButton } from './CardButton';

export class WeaponView{
    private weaponCardView: CardView | null = null;
    private lastDefeatedView: CardView | null = null;
    private clickCallback: (()=>void) | null = null;
    private emptySlot: CardButton | null = null;

    constructor(
        private scene: Phaser.Scene,
        private x:number,
        private y:number,
        private spacing:number= 20,
        private cardWidth: number= 180,
        private cardHeight: number= 260
    ){}

    onWeaponClicked(callback:()=>void):void{
        this.clickCallback = callback;
    }

    render( weapon: Weapon | null): void{
        this.clear();

        if(!weapon){
            this.emptySlot = new CardButton(
                this.scene, 
                this.x, 
                this.y, 
                'Sin\nArma', 
                false,
                undefined,
                this.cardWidth,
                this.cardHeight
            );

            this.emptySlot.setAlpha(0.4);
            return;
        }

        this.weaponCardView = new CardView( 
            this.scene, 
            this.x, 
            this.y, 
            weapon.getWeapon(), 
            true,
            this.cardWidth,
            this.cardHeight
        );

        this.weaponCardView.on('clicked',()=>this.clickCallback?.());
        const lastDefeated = weapon.getLastMonsterDefeated();

        if(lastDefeated){
            this.lastDefeatedView = new CardView (
                this.scene,
                this.x + this.cardWidth + this.spacing, 
                this.y, 
                lastDefeated, 
                false,
                this.cardWidth,
                this.cardHeight
            );
        }
    }

    private clear(){
        this.weaponCardView?.destroy();
        this.emptySlot?.destroy();
        this.lastDefeatedView?.destroy();
        this.weaponCardView = null;
        this.emptySlot = null;
        this.lastDefeatedView = null;
    }

    getWeaponCardView(): CardView | null{
        return this.weaponCardView;
    }
    getWeaponPosition():{x:number; y:number}{
        return{ x: this.x, y:this.y }
    }

    showInvalidAttack():void{
        if(!this.lastDefeatedView) return;

        const card = this.lastDefeatedView;

        this.scene.tweens.add({
            targets:card,
            x: card.x + 8,
            duration:60,
            yoyo: true, repeat: 2,
            ease: 'Sine.easeInOut'
        });
    }

    animateLastDefeatedExit(onComplete: ()=> void): void{
        
        const targets= [
            this.weaponCardView,
            this.lastDefeatedView
        ].filter((view): view is CardView => view !=null);
        
        if(targets.length === 0){
            onComplete();
            return;
        }
        targets.forEach(view=>{
            view.setInputEnabled(false);
            view.setAlpha(1);
        })

        this.scene.tweens.add({
            targets,
            alpha:0,
            scaleX: 0.85, scaleY: 0.85,
            duration: 300,
            ease: 'Cubic.easeIn',
            onComplete
        });
    } 

    getLastDefeatedPosition():{x:number; y:number}{
        return { 
            x:this.x + this.cardWidth + this.spacing, 
            y:this.y
        };
    }


    updateLayout(
        x:number, y:number, spacing:number,
        cardWidth:number, cardHeight:number
    ):void{
        this.x= x;
        this.y= y;
        this.spacing = spacing;

        this.cardWidth = cardWidth;
        this.cardHeight = cardHeight;

        this.weaponCardView?.setLayoutSize(cardWidth, cardHeight); //redimensionar arma equipada
        this.weaponCardView?.setLayoutPosition(x,y); //reubicar arma equipada

        this.emptySlot?.setLayoutSize(cardWidth, cardHeight);
        this.emptySlot?.setLayoutPosition(x,y); //reubicar espacio vacio si no hay arma

        this.lastDefeatedView?.setLayoutSize(cardWidth, cardHeight);
        this.lastDefeatedView?.setLayoutPosition(x+ this.cardWidth+ this.spacing, y); //reubicar ultimo monstruo derrotado
    }
}
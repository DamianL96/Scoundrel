import * as Phaser from 'phaser';
import { GameSession } from '../domain/GameSession';
import { Card } from '../domain/Card';
import { RoomView } from '../game/RoomView';
import { CardButton } from '../game/CardButton';
import { DeckView } from '../game/DeckView';
import { WeaponView } from '../game/WeaponView';
import { cardTextureKey } from '../game/cardTextures';
import { Suit } from '../domain/enums/Suit';
import { LayoutConfig } from '../game/LayoutConfig';
import { calculateLayout } from '../game/calculateLayout';

export class MainScene extends Phaser.Scene{

    private gameSession!: GameSession;
    private roomView!: RoomView;
    private healthText: Phaser.GameObjects.Text;
    private selectedMonster: Card | null = null;
    
    private bareHandedButton: CardButton;
    private escapeButton: CardButton;

    private deckView: DeckView;
    private weaponView: WeaponView;
    private isGameOver: boolean = false;

    private isAnimating: boolean = false;
    private layout!: LayoutConfig;

    constructor(){
        super({key:'MainScene'});
    }

    preload():void{
        const available: Card[]=[
            new Card(Suit.HEART, 3),
            new Card(Suit.HEART, 4),
            new Card(Suit.HEART, 5),
            new Card(Suit.HEART, 6),
            new Card(Suit.HEART, 7),
            new Card(Suit.HEART, 8),
            new Card(Suit.HEART, 9),
            new Card(Suit.HEART, 10),
        ];
        available.forEach(card=>{
            const key = cardTextureKey(card);
            this.load.image(key, `assets/cards/${key}.png`);
        })
        
    }

    create():void{

        this.layout = calculateLayout(this.scale.width, this.scale.height);

        this.isGameOver = false;
        this.selectedMonster = null;

        this.gameSession = new GameSession();
        this.gameSession.start();

        this.healthText = this.add.text(this.layout.healthX, this.layout.healthY, '', { fontSize:`${this.layout.healthText}px`, color: '#ffffff'});
        this.healthText.setOrigin(0.5);

        this.roomView = new RoomView(
            this, 
            this.layout.roomY,
            this.layout.deckX,
            this.layout.deckY,
            this.layout.cardWidth,
            this.layout.cardHeight,
            this.layout.cardSpacing,
            this.layout.columns
        );
        this.roomView.onCardClicked(card => this.handle(() => this.onCardClicked(card)));


        this.bareHandedButton = new CardButton( 
            this, 
            this.layout.bareHandedX, 
            this.layout.bareHandedY, 
            'A puño \nlimpio',
            true,
            undefined,
            this.layout.cardWidth,
            this.layout.cardHeight
        );
        this.bareHandedButton.on('clicked', () => this.onBareHandClicked());

        this.weaponView= new WeaponView(
            this, 
            this.layout.weaponX, 
            this.layout.weaponY,
            this.layout.cardSpacing,
            this.layout.cardWidth,
            this.layout.cardHeight
        );
        this.weaponView.onWeaponClicked(() => this.onWeaponSlotClicked());

        this.escapeButton = new CardButton( 
            this, 
            this.layout.escapeX, 
            this.layout.escapeY, 
            'Huir',
            true,
            undefined,
            this.layout.cardWidth,
            this.layout.cardHeight
        );
        this.escapeButton.on('clicked', ()=> this.handle ( () => this.onEscapeClicked()));

        this.deckView = new DeckView(
            this, 
            this.layout.deckX, 
            this.layout.deckY,
            this.layout.cardWidth,
            this.layout.cardHeight
        );
        this.deckView.onDeckClicked(()=> this.handle ( () => this.onDeckClicked()));

        this.render();

        this.scale.on(
            Phaser.Scale.Events.RESIZE,
            this.handleResize,
            this    
        );
    }

    private handleResize( gameSize: Phaser.Structs.Size): void{
        if(this.isAnimating) return;

        this.layout = calculateLayout(gameSize.width, gameSize.height);
        
        //actualizar las posiciones de vistas y tamaño de cartas cuando se redimenciona la ventana
        this.roomView.updateLayout(this.layout.roomY, this.layout.deckX, this.layout.deckY, this.layout.cardWidth, this.layout.cardHeight, this.layout.cardSpacing, this.layout.columns);
        
        this.deckView.setLayoutSize(this.layout.cardWidth, this.layout.cardHeight);
        this.deckView.setLayoutPosition(this.layout.deckX, this.layout.deckY);

        this.weaponView.updateLayout(this.layout.weaponX, this.layout.weaponY, this.layout.cardSpacing,this.layout.cardWidth, this.layout.cardHeight);
        
        this.bareHandedButton.setLayoutSize(this.layout.cardWidth,this.layout.cardHeight);
        this.bareHandedButton.setLayoutPosition(this.layout.bareHandedX, this.layout.bareHandedY);
        
        this.escapeButton.setLayoutSize(this.layout.cardWidth, this.layout.cardHeight);
        this.escapeButton.setLayoutPosition(this.layout.escapeX, this.layout.escapeY);
        
        this.healthText.setPosition(this.layout.healthX, this.layout.healthY);
        this.healthText.setFontSize(`${this.layout.healthText}px`);
    }

    private render(): void{
        this.roomView.render(this.gameSession.room.getCards(), this.selectedMonster);
        this.updateHealthText();

        this.deckView.render(this.gameSession.deck.getRemainingCards().length, this.gameSession.room.canReload());
        this.weaponView.render(this.gameSession.player.getWeapon());
        this.escapeButton.setEnabled(this.gameSession.canEscape());
        this.checkGameOver();
    }

    private updateHealthText():void{ //toma la vida del jugador y la dibuja
        this.healthText.setText(`Vida: ${this.gameSession.player.getHealth()}`);
    }


    private onCardClicked(card: Card): void{
        if(card.isMonster()){
            this.selectedMonster = card;
            return;
        }

        if(card.isPotion()){
            this.startHeal(card);
            return;
        }
        //si no es pocion ni monstruo es un arma que se equipa
        this.startEquip(card);
    }



    private onBareHandClicked(): void{
        if(!this.selectedMonster) return;
        this.startAttack(this.bareHandedButton, false);
    }

    private onWeaponSlotClicked():void{
        if(!this.selectedMonster || !this.gameSession.player.hasWeapon()) return;

        const weaponCard = this.weaponView.getWeaponCardView();
        if(!weaponCard) return;
        
        this.startAttack(weaponCard, true);
    }

    private onDeckClicked():void{
        if(!this.gameSession.room.canReload()) return;
        this.gameSession.loadRoom();
    }

    private onEscapeClicked():void{
        if(!this.gameSession.canEscape()) return;
        this.gameSession.escapeRoom();
        this.selectedMonster = null;
    }

    private checkGameOver():void{
        if(this.isGameOver)return;
        if(!this.gameSession.hasWon() && !this.gameSession.hasLost()) return;

        this.isGameOver = true;

        this.time.delayedCall(1000, ()=>{
            this.scene.start('GameOverScene',{
                won: this.gameSession.hasWon(),
                points: this.gameSession.points()
            })
        })
    }

    private handle(action:()=>void):void{
        if(this.isGameOver || this.isAnimating)return;

        const previousHealth= this.gameSession.player.getHealth();
        action();

        if(this.isAnimating)return;

        const currentHealth= this.gameSession.player.getHealth(); 
        this.render();

        if(previousHealth !== currentHealth){
            this.animateHealtChange(previousHealth, currentHealth);
        }
    }

    private playDamageEffect(): void{
        const camera = this.cameras.main;

        camera.shake(280, 0.002); //verificar la cantidad de daño y cambiar efecto por la cantidad de daño
        //100 duracion en milisegundos, 0.002 intensidad de sacudida
        camera.flash(200, 255, 40, 40);
    }

    private animateHealtChange(previousHealt: number, currentHealth: number):void{
        const counter = { value:previousHealt };

        this.healthText.setText(`♥: ${previousHealt}`);

        this.tweens.add({
            targets:counter,
            value:currentHealth,
            duration:450,
            ease:'Cubic.easeOut',
            onUpdate:()=>{
                this.healthText.setText(
                    `♥: ${Math.round(counter.value)}`
                );
            },
            onComplete:()=>{
                this.healthText.setText(`♥ ${currentHealth}`);
            }
        });

        if(currentHealth < previousHealt){
            this.playDamageEffect();
            this.healthText.setTint(0xff5555); //se pone rojo
        }
        if(currentHealth !== previousHealt){
            this.time.delayedCall(500, ()=>{
                this.healthText.clearTint();
            })
        }
    }

    //realiza las animaciones del ataque
    private startAttack( attacker: CardButton, useWeapon:boolean): void{
        
        if(!this.selectedMonster || this.isAnimating) return;

        const monster= this.selectedMonster;

        if(useWeapon && !this.gameSession.canFightWithWeapon(monster)){
            this.weaponView.showInvalidAttack();
            return;
        }//si el arma no puede derrotar al monstruo

        const target= this.roomView.getCardPosition(monster); 
        const monsterView= this.roomView.getCardView(monster);

        if(!target || !monsterView) return;

        this.isAnimating = true;
        
        attacker.animateAttack(
            
            target.x, target.y,
            
            //al impactar
            ()=>{
                this.roomView.playHittEffect(monster);
            },

            //cuando termina la animacion
            ()=>{
                const previousHealth = this.gameSession.player.getHealth();
                this.gameSession.playCard(monster, useWeapon);
                this.selectedMonster = null;

                const currentHealth = this.gameSession.player.getHealth();

                if(currentHealth < previousHealth){
                    this.animateHealtChange(previousHealth, currentHealth);
                }

                this.time.delayedCall(400, ()=>{
                    const destination = useWeapon
                        ? this.weaponView.getLastDefeatedPosition()
                        : null;

                    monsterView?.animateDefeat(destination, () => {
                        this.isAnimating = false;
                        this.render();
                    });
                });

                

                    
            }
        );
    }

    private startHeal(card: Card):void{
        if(this.isAnimating)return;

        const cardView= this.roomView.getCardView(card);

        if(!cardView)return;

        this.isAnimating= true;

        const targetX = this.healthText.x;
        const targetY = this.healthText.y;

        cardView.animateHeal(targetX,targetY, ()=>{
            
            const previousHealt= this.gameSession.player.getHealth();

            this.isAnimating= false;
        
            this.handle(()=>{
                this.gameSession.playCard(card);
            });

            const currentHealth = this.gameSession.player.getHealth();
            if(currentHealth > previousHealt){
                this.playHealEffect();
            }
        });
    }

    private playHealEffect():void{
        
        this.tweens.killTweensOf(this.healthText);

        this.healthText.setTint(0x66ff88);

        this.tweens.add({
            targets:this.healthText,
            scaleX: 1.25, scaleY: 1.25,
            duration: 120,
            yoyo: true,
            ease: 'Back.Out',
            onComplete: ()=>{ this.healthText.setScale(1)}
        });
    }

    startEquip(card:Card):void{
        if(this.isAnimating)return;

        const cardView = this.roomView.getCardView(card);
        if(!cardView)return;

        const target = this.weaponView.getWeaponPosition();

        this.isAnimating = true;
        
        cardView.animateEquip(target.x, target.y, () => {
            
            this.weaponView.animateLastDefeatedExit(() => {
                
                this.isAnimating = false;

                this.handle(() => {
                    this.gameSession.playCard(card);
                });
            });
        });
    }
}
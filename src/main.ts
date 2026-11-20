
import { GameOverScene } from './scenes/GameOverScene';
import { MainScene } from './scenes/MainScene';
import * as Phaser from 'phaser';

const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 1440,
    height: 800,
    backgroundColor: '#8f7a41',
    parent: 'game-container', //id del div en index.html donde aparece el canvas
    scale:{
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [MainScene, GameOverScene]
};

new Phaser.Game(config);

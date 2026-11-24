import { LayoutConfig } from "./LayoutConfig";

export function calculateLayout(width: number, height:number):LayoutConfig{
    const isMobile = width < 700 || height > width;

    if(isMobile){
        return{
            isMobile: true,
            cardWidth: 85,
            cardHeight: 123,
            cardSpacing: 8,

            roomY: height * 0.30,
            
            deckX: width *0.15,
            deckY: height *0.58,
            
            bareHandedX: width *0.30,
            bareHandedY: height *0.75,

            weaponX: width *0.70,
            weaponY: height *0.75,
            
            monsterDefeatedX: width *0.70,
            monsterDefeatedY: height *0.90,
            
            escapeX: width *0.80,
            escapeY: height *0.60,
            
            healthX: width *0.93,
            healthY: height *0.08
        };
    }

    return {
        isMobile: false,

        cardWidth: 180,
        cardHeight: 260,
        cardSpacing: 20,

        roomY: height * 0.34,

        deckX: width * 0.12,
        deckY: height * 0.34,

        bareHandedX: width * 0.31,
        bareHandedY: height * 0.75,

        weaponX: width * 0.46,
        weaponY: height * 0.75,

        monsterDefeatedX: width * 0.60,
        monsterDefeatedY: height * 0.75,

        escapeX: width * 0.82,
        escapeY: height * 0.75,

        healthX: width * 0.93,
        healthY: height * 0.08
    }
}
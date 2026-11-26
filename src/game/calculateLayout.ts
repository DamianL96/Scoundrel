import { LayoutConfig } from "./LayoutConfig";

export function calculateLayout(width: number, height:number):LayoutConfig{
    const isMobile = width < 700 || height > width;

    const cardWidth = isMobile ? 85 : 180;
    const cardHeight = isMobile ? 123 : 260;
    const cardSpacing = isMobile ? 8 : 20;

    const totalRoomWidth = cardWidth *4 + cardSpacing *3;
    const firstCardX = (width - totalRoomWidth) /2 + cardWidth /2;

    if(isMobile){
        return{
            isMobile: true,

            cardWidth,
            cardHeight,
            cardSpacing,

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

        cardWidth,
        cardHeight,
        cardSpacing,

        roomY: height * 0.34,

        deckX: width * 0.12,
        deckY: height * 0.34,

        bareHandedX:firstCardX,
        bareHandedY: height * 0.75,

        weaponX: firstCardX + cardWidth + cardSpacing,
        weaponY: height * 0.75,

        monsterDefeatedX: firstCardX + cardWidth*2 + cardSpacing*2,
        monsterDefeatedY: height * 0.75,

        escapeX: firstCardX + cardWidth*3 + cardSpacing*3,
        escapeY: height * 0.75,

        healthX: width * 0.93,
        healthY: height * 0.08
    }
}
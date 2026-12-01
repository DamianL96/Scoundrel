import { LayoutConfig } from "./LayoutConfig";
import { calculateRoomPositions } from "./roomLayout";

export function calculateLayout(width: number, height:number):LayoutConfig{
    const isMobile = width < 769;

    const cardWidth = isMobile ? 85 : 140;
    const cardHeight = isMobile ? 123 : 202;
    const cardSpacing = isMobile ? 8 : 20;

    const totalRoomWidth = cardWidth *4 + cardSpacing *3;

    const roomY = isMobile ? height*0.30: height*0.34;
    const roomPositions = calculateRoomPositions(
        width, roomY, cardWidth, cardHeight, cardSpacing
    );

    const firstCardX = roomPositions[0].x;
    const lastCardX = roomPositions[3].x;

    if(isMobile){
        return{
            isMobile: true,

            cardWidth,
            cardHeight,
            cardSpacing,

            roomY: height * 0.30,
            
            deckX: firstCardX,
            deckY: height *0.12,
            
            bareHandedX: firstCardX,
            bareHandedY: height *0.55,

            weaponX: firstCardX + cardWidth + cardSpacing,
            weaponY: height *0.55,
            
            monsterDefeatedX: firstCardX + cardWidth*2 + cardSpacing*2,
            monsterDefeatedY: height *0.55,
            
            escapeX: firstCardX + cardWidth*3 + cardSpacing*3,
            escapeY: height *0.55,
            
            healthX: width *0.93,
            healthY: height *0.08
        };
    }

    return {
        isMobile: false,

        cardWidth,
        cardHeight,
        cardSpacing,

        roomY: height * 0.46,

        deckX: firstCardX,
        deckY: height * 0.14,

        bareHandedX:firstCardX,
        bareHandedY: height * 0.75,

        weaponX: firstCardX + cardWidth + cardSpacing,
        weaponY: height * 0.75,

        monsterDefeatedX: firstCardX + cardWidth*2 + cardSpacing*2,
        monsterDefeatedY: height * 0.75,

        escapeX: firstCardX + cardWidth*3 + cardSpacing*3,
        escapeY: height * 0.75,

        healthX: lastCardX,
        healthY: cardHeight/2
    }
}
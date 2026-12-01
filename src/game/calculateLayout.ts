import { LayoutConfig } from "./LayoutConfig";
import { calculateRoomPositions } from "./roomLayout";

export function calculateLayout(width: number, height:number):LayoutConfig{
    const isMobile = width <= 426;
    const isTablet = width < 769 && width > 426;

    //aspect ratio 2:3 cartas españolas
    //mobile cardWidth=65, cardHeight=98
    //tablet cardWidth=85, cardHeight=128
    //desktop cardWidth=140, cardHeight=210

    let cardWidth;
    let cardHeight;
    let cardSpacing;

    const targetRoomWidth= Math.min( width * 0.70, 1100);
    
    if(isMobile && !isTablet){
        cardWidth = 85;
        cardHeight = 128;
        cardSpacing = 16;

    }else if(isTablet){
        cardWidth = 85;
        cardHeight = 128;
        cardSpacing = Math.max(20, Math.min(40,(targetRoomWidth - cardWidth *4)/3));
    
    }else{
        cardWidth = 120;
        cardHeight = 180;
        cardSpacing = Math.max(20, Math.min(60,(targetRoomWidth - cardWidth *4)/3));
    }

    

    
    const totalRoomWidth = cardWidth *4 + cardSpacing *3;

    const columns = isMobile ? 2 : 4;

    const roomY = isMobile
        ? height *0.40
        : isTablet
            ? height *0.30
            : height *0.46;

    const roomPositions = calculateRoomPositions(
        width, roomY, cardWidth, cardHeight, cardSpacing, columns
    );

    const firstCardX = roomPositions[0].x;
    const lastCardX = roomPositions[3].x;

    if(isMobile && !isTablet){
        return{
            isMobile: true,
            isTablet: false,

            cardWidth,
            cardHeight,
            cardSpacing,

            roomY,
            columns,
            
            deckX: firstCardX -30,
            deckY: height *0.12,
            
            bareHandedX: firstCardX -30,
            bareHandedY: height *0.70,

            weaponX: firstCardX,
            weaponY: height *0.88,
            
            monsterDefeatedX: lastCardX,
            monsterDefeatedY: height *0.88,
            
            escapeX: lastCardX +30,
            escapeY: height *0.70,
            
            healthX: lastCardX +30,
            healthY: cardHeight,
            healthText: 12
        };

    }else if(isTablet){
        return{
            isMobile: false,
            isTablet: true,

            cardWidth,
            cardHeight,
            cardSpacing,

            roomY,
            columns,
            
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
            
            healthX: lastCardX,
            healthY: cardHeight/2,
            healthText: 16
        };
    }

    return {
        isMobile: false,
        isTablet: false,

        cardWidth,
        cardHeight,
        cardSpacing,

        roomY,
        columns,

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
        healthY: cardHeight/2,
        healthText: 24
    }
}
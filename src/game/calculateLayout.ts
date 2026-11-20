import { LayoutConfig } from "./LayoutConfig";

export function calculateLayout(width: number, height:number):LayoutConfig{
    const isMobile = width < 700 || height > width;

    if(isMobile){
        return{
            isMobile: true,
            cardWidth: 65,
            cardHeight: 94,
            cardSpacing: 12,
            roomY: height * 0.40,
            deckX: width *0.15,
            deckY: height *0.78,
            weaponX: width *0.50,
            weaponY: height *0.78,
            bareHandedX: width *0.80,
            bareHandedY: height *0.78,
            escapeX: width *0.80,
            escapeY: height *0.60,
        };
    }

    return {
        isMobile: true,
        cardWidth: 65,
        cardHeight: 94,
        cardSpacing: 12,
        roomY: height * 0.40,
        deckX: width * 0.15,
        deckY: height * 0.78,
        weaponX: width * 0.50,
        weaponY: height * 0.78,
        bareHandedX: width * 0.80,
        bareHandedY: height * 0.78,
        escapeX: width * 0.80,
        escapeY: height * 0.60,
    }
}
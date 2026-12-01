export interface LayoutConfig{
    isMobile: boolean;
    isTablet: boolean;

    //cartas
    cardWidth: number;
    cardHeight: number;
    cardSpacing: number;

    //habitacion
    roomY: number;
    columns: number;

    //mazo
    deckX: number;
    deckY: number;

    //puño
    bareHandedX: number;
    bareHandedY: number;

    //arma
    weaponX: number;
    weaponY: number;

    //monstruo derrotado
    monsterDefeatedX: number;
    monsterDefeatedY: number;

   
    //escapar
    escapeX: number;
    escapeY: number;

    //vida
    healthX: number;
    healthY: number;
    healthText: number;
}
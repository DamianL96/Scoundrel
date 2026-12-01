export interface RoomCardPosition{
    x: number;
    y: number;
}

export function calculateRoomPositions(
    width: number,
    centerY: number,
    cardWidth: number,
    cardHeight: number,
    spacing: number,
    columns: number = 4,
    slots: number = 4
):RoomCardPosition[]{

    const totalWidth = columns * cardWidth + (columns -1) * spacing;

    const totalRows = Math.ceil(slots / columns);
    const rowSpacing = 14;

    const startX = (width - totalWidth)/ 2 + cardWidth/2;
    const startY = centerY - ((totalRows-1) * (cardHeight+rowSpacing))/2;

    return Array.from( {length:slots}, (_,slotIndex)=>{
        const column = slotIndex % columns;
        const row = Math.floor(slotIndex/columns);

        return{
            x: startX + column * (cardWidth + spacing),
            y: startY + row * (cardHeight + rowSpacing)
        };
    });
}
class Queen {
  constructor() {
    this.type = "QUEEN";
  }

  validateMove(move) {
    const dx = Math.abs(move.destinationX - move.sourceX);
    const dy = Math.abs(move.destinationY - move.sourceY);

    // Ruch jak goniec (dx === dy) LUB jak wieża (dx === 0 lub dy === 0)
    // Oraz ochrona przed kliknięciem w to samo pole
    if ((dx === dy || dx === 0 || dy === 0) && (dx > 0 || dy > 0)) {
      return true;
    }
    return false;
  }
}
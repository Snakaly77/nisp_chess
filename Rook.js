class Rook {
  constructor() {
    this.type = "ROOK";
  }

  validateMove(move) {
    const dx = Math.abs(move.destinationX - move.sourceX);
    const dy = Math.abs(move.destinationY - move.sourceY);

    // Ruch tylko w pionie (dx === 0) lub tylko w poziomie (dy === 0)
    if ((dx > 0 && dy === 0) || (dx === 0 && dy > 0)) {
      return true;
    }
    return false;
  }
}

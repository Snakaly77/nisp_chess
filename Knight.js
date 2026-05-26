class Knight {
  constructor() {
    this.type = "KNIGHT";
  }

  validateMove(move) {
    const dx = Math.abs(move.destinationX - move.sourceX);
    const dy = Math.abs(move.destinationY - move.sourceY);

    // Ruch 2 w bok i 1 w dół/górę LUB 1 w bok i 2 w dół/górę
    if ((dx === 1 && dy === 2) || (dx === 2 && dy === 1)) {
      return true;
    }
    return false;
  }
}
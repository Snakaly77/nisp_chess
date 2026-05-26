class King {
  constructor() {
    this.type = "KING";
  }

  validateMove(move) {
    const dx = Math.abs(move.destinationX - move.sourceX);
    const dy = Math.abs(move.destinationY - move.sourceY);

    // Maksymalnie 1 pole w każdą stronę, ale nie może stać w miejscu
    if (dx <= 1 && dy <= 1 && (dx > 0 || dy > 0)) {
      return true;
    }
    return false;
  }
}
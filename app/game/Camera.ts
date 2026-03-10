export class Camera {
    public x = 0;
    public y = 0;

    constructor(
        public width: number,
        public height: number,
        private worldWidth: number,
        private worldHeight: number
    ) {}

    move(dx: number, dy: number) {
        this.x += dx;
        this.y += dy;

        // Clamp to world bounds
        this.x = Math.max(0, Math.min(this.x, this.worldWidth - this.width));
        this.y = Math.max(0, Math.min(this.y, this.worldHeight - this.height));
    }
}
const GameState = Object.freeze({
    IDLE: 'idle',
    RUNNING: 'running',
    PAUSED: 'paused',
    OVER: 'over',
})

class Game {
    constructor({ renderer, ui, sound }) {
        this.renderer = renderer
        this.ui = ui
        this.sound = sound

        this.board = new Board(CONFIG.COLS, CONFIG.ROWS)
        this.bag = new PieceBag()
        this.state = GameState.IDLE
        this.frameId = null

        this.loop = this.loop.bind(this)

        this.resetStats()
    }

    get isRunning() {
        return this.state === GameState.RUNNING
    }

    get canControl() {
        return this.isRunning && this.clearing === null && this.piece !== null
    }

    get dropInterval() {
        const speed = CONFIG.START_SPEED * CONFIG.SPEED_FACTOR ** (this.level - 1)
        return Math.max(CONFIG.MIN_SPEED, speed)
    }

    resetStats() {
        this.score = 0
        this.lines = 0
        this.level = 1
        this.piece = null
        this.nextType = null
        this.clearing = null
    }

    start() {
        if (this.state === GameState.RUNNING || this.state === GameState.PAUSED) return

        this.board.reset()
        this.bag.reset()
        this.resetStats()
        this.nextType = this.bag.next()
        this.spawn()

        this.state = GameState.RUNNING
        this.ui.hideOverlay()
        this.ui.updateStats(this)
        this.startLoop()
    }

    togglePause() {
        if (this.state === GameState.RUNNING) {
            this.state = GameState.PAUSED
            this.stopLoop()
            this.sound.play('pause')
            this.ui.showPause()
        } else if (this.state === GameState.PAUSED) {
            this.state = GameState.RUNNING
            this.ui.hideOverlay()
            this.sound.play('pause')
            this.startLoop()
        }
    }

    handleStartKey() {
        if (this.state === GameState.PAUSED) {
            this.togglePause()
        } else {
            this.start()
        }
    }

    gameOver() {
        this.state = GameState.OVER
        this.clearing = null
        this.stopLoop()
        this.render()
        this.sound.play('gameover')
        this.ui.showGameOver(this)
    }

    startLoop() {
        this.stopLoop()
        this.lastTime = performance.now()
        this.dropTimer = 0
        this.frameId = requestAnimationFrame(this.loop)
    }

    stopLoop() {
        if (this.frameId !== null) {
            cancelAnimationFrame(this.frameId)
            this.frameId = null
        }
    }

    loop(time) {
        const deltaTime = time - this.lastTime
        this.lastTime = time

        if (this.clearing) {
            this.clearing.elapsed += deltaTime
            if (this.clearing.elapsed >= CONFIG.CLEAR_ANIMATION) {
                this.finishClearing()
            }
        } else {
            this.dropTimer += deltaTime
            if (this.dropTimer >= this.dropInterval) {
                this.dropTimer = 0
                this.stepDown()
            }
        }

        if (!this.isRunning) return

        this.render()
        this.frameId = requestAnimationFrame(this.loop)
    }

    render() {
        this.renderer.render(this.getRenderState())
    }

    getRenderState() {
        const clearing = this.clearing
        return {
            grid: this.board.grid,
            piece: this.piece,
            ghostDistance: this.piece ? this.board.dropDistance(this.piece) : 0,
            nextType: this.nextType,
            flashRows: clearing ? clearing.rows : [],
            flashOn: clearing ? Math.floor(clearing.elapsed / CONFIG.BLINK_INTERVAL) % 2 === 0 : false,
        }
    }

    spawn() {
        this.piece = new Piece(this.nextType)
        this.nextType = this.bag.next()

        if (!this.board.isValid(this.piece)) {
            this.gameOver()
        }
    }

    stepDown() {
        if (this.board.isValid(this.piece, 0, 1)) {
            this.piece.y++
        } else {
            this.lockPiece()
        }
    }

    lockPiece(playSound = true) {
        const fitsInside = this.board.lock(this.piece)
        this.piece = null

        if (!fitsInside) {
            this.gameOver()
            return
        }

        const fullRows = this.board.findFullRows()
        if (fullRows.length > 0) {
            this.clearing = { rows: fullRows, elapsed: 0 }
            this.sound.play(fullRows.length === 4 ? 'tetris' : 'clear')
            return
        }

        if (playSound) this.sound.play('lock')
        this.nextTurn()
    }

    finishClearing() {
        const { rows } = this.clearing
        this.clearing = null
        this.board.removeRows(rows)
        this.addClearedLines(rows.length)
        this.nextTurn()
    }

    nextTurn() {
        this.dropTimer = 0
        this.spawn()
        this.ui.updateStats(this)
    }

    addClearedLines(count) {
        this.score += CONFIG.LINE_SCORES[count] * this.level
        this.lines += count

        const newLevel = Math.floor(this.lines / CONFIG.LINES_PER_LEVEL) + 1
        if (newLevel > this.level) {
            this.level = newLevel
            this.sound.play('levelup')
        }
    }

    move(dx) {
        if (!this.canControl) return
        if (this.board.isValid(this.piece, dx, 0)) {
            this.piece.x += dx
            this.sound.play('move')
        }
    }

    rotate() {
        if (!this.canControl) return
        const rotated = Piece.rotate(this.piece.matrix)
        for (const [dx, dy] of WALL_KICKS) {
            if (this.board.isValid(this.piece, dx, dy, rotated)) {
                this.piece.matrix = rotated
                this.piece.x += dx
                this.piece.y += dy
                this.sound.play('rotate')
                return
            }
        }
    }
    softDrop() {
        if (!this.canControl) return

        if (this.board.isValid(this.piece, 0, 1)) {
            this.piece.y++
            this.score += CONFIG.SOFT_DROP_SCORE
            this.dropTimer = 0
            this.ui.updateStats(this)
        } else {
            this.lockPiece
        }
    }

    hardDrop() {
        if (!this.canControl) this.return
        const distance = this.board.dropDistance(this.piece)
        this.piece.y += distance
        this.score += distance * CONFIG.HARD_DROP_SCORE
        this.sound.play('drop')
        this.lockPiece(false)
        this.ui.updateStats(this)
    }
}
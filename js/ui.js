class UI {
  constructor() {
    const byId = id => document.getElementById(id)

    this.el = {
      score: byId('score'),
      level: byId('level'),
      lines: byId('lines'),
      overlay: byId('overlay'),
      overlayTitle: byId('overlay-title'),
      overlayText: byId('overlay-text'),
      startBtn: byId('start-btn'),
      themeBtn: byId('theme-btn'),
    }
  }
  updateStats({score, level, lines}) {
    this.el.score.textContent = score
    this.el.level.textContent = level
    this.el.lines.textContent = lines
  }
  showStart() {
    this.showOverlay('Tetris', 'Fill complete lines to clear them', 'Start')
  }
  showPause() {
    this.showOverlay('Paused', 'Press P to continue', 'Continue')
  }
  showGameOver({score, level, lines}) {
    this.showOverlay(
      'Game over',
      `Score: ${score}\nLevel: ${level}\nLines: ${lines}`,
      'Play again',
    )
  }
  showOverlay(title, text, buttonLabel) {
    this.el.overlayTitle.textContent = title
    this.el.overlayText.textContent = text
    this.el.startBtn.textContent = buttonLabel
    this.el.overlay.hidden = false
  }
  hideOverlay() {
    this.el.overlay.hidden = true
  }

  onStartClick(callback) {
    this.el.startBtn.addEventListener('click', callback)
  }
  onThemeClick(callback) {
    this.el.themeBtn.addEventListener('click', callback)
  }
}
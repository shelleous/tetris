class SoundManager {
  constructor() {
    this.muted = false
    this.effects = {}

    const names = ['move', 'rotate', 'drop', 'lock', 'clear', 'tetris', 'levelup', 'gameover', 'pause']
    for (const name of names) {
      const audio = new Audio(`./assets/sounds/${name}.wav`)
      audio.preload = 'auto'
      this.effects[name] = audio
    }
  }
  play(name) {
    const original = this.effects[name]
    if (this.muted || !original) return
    
    const copy = original.cloneNode()
    copy.volume = CONFIG.SOUND_VOLUME
    copy.play().catch(() => {})
  }
  toggle() {
    this.muted = !this.muted
  }
}

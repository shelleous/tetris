document.addEventListener('DOMContentLoaded', () => {
  const renderer = new Renderer(
    document.getElementById('board-canvas'),
    document.getElementById('next-canvas')
  )
  renderer.resize(30)

  const ui = new UI()
  const sound = new SoundManager()
  const game = new Game({renderer, ui, sound})
  
  const theme = new ThemeManager(() => {
    renderer.updateThemeColors()
    game.render()
  })

  new InputHandler({
    left: () => game.move(-1),
    right: () => game.move(1),
    rotate: () => game.rotate(),
    softDrop: () => game.softDrop(),
    hardDrop: () => game.hardDrop(),
    pause: () => game.togglePause(),
    mute: () => sound.toggle(),
    start: () => game.handleStartKey(),
  })
  ui.onStartClick(() => game.handleStartKey())
  ui.onThemeClick(() => theme.toggle())
  ui.showStart()
})
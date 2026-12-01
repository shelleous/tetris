document.addEventListener('DOMContentLoaded', () => {
    const renderer = new Renderer(
        document.getElementById('board-canvas'),
        document.getElementById('next-canvas'),
    )
    renderer.resize(30)

    const ui = new UI()
    const sound = new SoundManager()
    const game = new Game({ renderer, ui, sound })
    game.render()

    ui.onStartClick(() => game.start())
    ui.showStart()
})
class InputHandler {
  constructor(actions) {
    this.actions = actions

    this.keyMap = {
      KeyA: 'left',
      KeyD: 'right',
      KeyW: 'rotate',
      KeyS: 'softDrop',
      Space: 'hardDrop',
      KeyP: 'pause',
      Escape: 'pause',
      KeyM: 'mute',
      Enter: 'start',
    }
    this.repeatable = ['left', 'right', 'softDrop']
    document.addEventListener('keydown', event => this.handleKey(event))
    this.bindTouchButtons()
  }
  handleKey(event) {
    const action = this.keyMap[event.code]
    if(!action) return

    event.preventDefault()
    if (event.repeat && !this.repeatable.includes(action)) return
    this.trigger(action)
  }
  bindTouchButtons() {
    document.querySelectorAll('[data-action]').forEach(button => {
      button.addEventListener('pointerdown', event => {
        event.preventDefault()
        this.trigger(button.dataset.action)
      })
    })
  }
  trigger(action) {
    const handler = this.actions[action]
    if (handler) handler()
  }
}
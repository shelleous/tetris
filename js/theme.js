class ThemeManager {
  constructor(onChange) {
    this.storageKey = 'tetris.theme'
    this.onChange = onChange
    const saved = this.load()
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    this.apply(saved || (systemPrefersDark ? 'dark' : 'light'))
  }
  get current() {
    return document.documentElement.dataset.theme
  }
  toggle() {
    this.apply(this.current === 'dark' ? 'light' : 'dark')
    this.save()
  }
  apply(theme) {
    document.documentElement.dataset.theme = theme
    this.onChange(theme)
  }
  load() {
    try {
      return localStorage.getItem(this.storageKey)
    }
    catch {
      return null
    }
  }
  save() {
    try {
      localStorage.setItem(this.storageKey, this.current)
    }
    catch {
      
    }
  }
}
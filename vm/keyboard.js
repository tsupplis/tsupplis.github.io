// The bundled SDL listens on document for legacy numeric key codes. Touch
// keyboards can instead deliver text edits with no corresponding physical key.
function connectKeyboard(editor, canvas) {
  const plain =   "1234567890-=[]\\;',./`"
  const shifted = "!@#$%^&*()_+{}|:\"<>?~"
  const codes = [49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 173, 61, 219, 221,
                 220, 59, 222, 188, 190, 191, 192]

  function send(type, keyCode) {
    const event = new Event(type, { bubbles: true, cancelable: true })
    event.keyCode = keyCode
    canvas.dispatchEvent(event)
  }

  function typeCharacter(char) {
    const index = shifted.indexOf(char)
    const shift = index >= 0 || /[A-Z]/.test(char)
    let code = codes[index >= 0 ? index : plain.indexOf(char)]
    if (/[a-zA-Z ]/.test(char)) code = char.toUpperCase().charCodeAt(0)
    if (char === '\n') code = 13
    if (char === '\b') code = 8
    if (!code) return
    if (shift) send('keydown', 16)
    send('keydown', code)
    send('keyup', code)
    if (shift) send('keyup', 16)
  }

  // Keep SDL from cancelling native edits or receiving the same key twice.
  // Physical shortcuts and navigation keys still go to SDL unchanged.
  function handleKey(event) {
    if (event.ctrlKey || event.altKey || event.metaKey) return
    if (event.key.length === 1 || event.keyCode === 229 ||
        ['Unidentified', 'Shift', 'Enter', 'Backspace'].includes(event.key)) {
      event.stopPropagation()
    }
  }
  for (const type of ['keydown', 'keypress', 'keyup']) editor.addEventListener(type, handleKey)

  // The XT loses keys if several edits arrive together. Send the first one
  // immediately and limit bursts to 20 characters per second.
  let pending = ''
  function sendNext() {
    if (!pending) return
    typeCharacter(pending[0])
    setTimeout(() => {
      pending = pending.slice(1)
      sendNext()
    }, 50)
  }

  // One invisible character lets Backspace produce an edit even after a reset.
  const marker = '\u200b'
  editor.value = marker
  editor.addEventListener('click', () => editor.setSelectionRange(1, 1))
  editor.addEventListener('input', event => {
    if (event.isComposing) return
    const idle = !pending
    pending += event.inputType === 'deleteContentBackward' ? '\b' : editor.value.replace(marker, '')
    editor.value = marker
    if (idle) sendNext()
  })
}

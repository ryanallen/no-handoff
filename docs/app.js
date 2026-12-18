const range = document.querySelector('.scene input')
range.oninput = () => {
  range.parentElement.style.setProperty('--cut', range.value + '%')
  range.setAttribute('aria-valuetext', range.value + '% wireframe')
}
range.oninput()

const form = document.querySelector('#signup')
const button = form.querySelector('button')
const statusLine = document.querySelector('#status')
const email = document.querySelector('#email')

form.onsubmit = async event => {
  event.preventDefault()
  if (button.disabled || form.elements.website.value) return
  button.disabled = true
  email.readOnly = true
  statusLine.className = ''
  statusLine.textContent = 'Sending…'
  try {
    // Google Forms accepts a standard form post but keeps its response private.
    await fetch(form.action, {
      method: 'POST',
      mode: 'no-cors',
      credentials: 'omit',
      body: new URLSearchParams({ [email.name]: email.value.trim() }),
      signal: AbortSignal.timeout(15000)
    })
    form.reset()
    form.querySelector('.fields').hidden = true
    statusLine.className = 'success'
    statusLine.textContent = 'Signup sent. I’ll email you with details on how to join.'
    document.querySelector('footer .jump').hidden = true
  } catch {
    statusLine.className = 'error'
    statusLine.textContent = 'Couldn’t confirm your signup. Check your connection and try again.'
    email.readOnly = false
    button.disabled = false
  }
}

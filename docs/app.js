const range = document.querySelector('.scene input')
range.oninput = () => {
  range.parentElement.style.setProperty('--cut', range.value + '%')
  range.setAttribute('aria-valuetext', range.value + '% wireframe')
}
range.oninput()

const form = document.querySelector('form')
const button = form.querySelector('button')
const statusLine = document.querySelector('#status')
const email = document.querySelector('#email')
button.disabled = false
form.onsubmit = async event => {
  event.preventDefault()
  if (button.disabled) return
  button.disabled = true
  email.readOnly = true
  statusLine.className = ''
  statusLine.textContent = 'Saving your email…'
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
      signal: AbortSignal.timeout(15000)
    })
    if (response.status === 204) {
      form.reset()
      form.querySelector('.fields').hidden = true
      statusLine.className = 'success'
      statusLine.textContent = 'You’re on the list. I’ll email you with details on how to join.'
      document.querySelector('footer .jump').hidden = true
      return
    }
    statusLine.textContent = response.status === 429 ? 'Please wait a minute and try again.'
      : response.status === 400 ? 'Check your email address and try again.'
      : 'Couldn’t save your email. Please try again.'
  } catch {
    statusLine.textContent = 'Couldn’t confirm your signup. Check your connection and try again.'
  }
  statusLine.className = 'error'
  email.readOnly = false
  button.disabled = false
}

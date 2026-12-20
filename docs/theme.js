(() => {
  const root = document.documentElement
  const key = 'nohandoff.appearance'
  const system = matchMedia('(prefers-color-scheme: dark)')
  let choice = 'system'
  let select

  function apply(value) {
    choice = value === 'dark' || value === 'light' ? value : 'system'
    root.dataset.theme = choice === 'system' ? (system.matches ? 'dark' : 'light') : choice
    root.dataset.appearance = choice
    if (select) {
      select.value = choice
      select.parentElement.querySelector('span').textContent = select.selectedOptions[0].text
    }
  }

  // Set the palette before the browser paints, even on a bookmarked lesson.
  try { choice = localStorage.getItem(key) } catch {}
  apply(choice)
  system.addEventListener('change', () => apply(choice))
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.newValue)
  })

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.querySelector('.appearance')
    picker.innerHTML = `
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <g class="system"><circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/></g>
        <g class="light"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></g>
        <path class="dark" d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>
      </svg>
      <span aria-hidden="true"></span>
      <select aria-label="Color theme" title="Color theme" autocomplete="off">
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>`
    select = picker.querySelector('select')
    apply(choice)
    select.addEventListener('change', () => {
      apply(select.value)
      try { localStorage.setItem(key, choice) } catch {}
    })
  })
})()

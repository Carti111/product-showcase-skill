function setupComparison(root) {
  const picker = root.querySelector('.topics')
  const buttons = picker.querySelectorAll('button')
  const panels = root.querySelectorAll('.exchange')
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      panels.forEach((panel, i) => {
        panel.hidden = i !== index
        buttons[i].setAttribute('aria-pressed', String(i === index))
      })
    })
  })
  picker.hidden = false
}

// Reuse the scenario markup as the offline answer bank.
function setupTutorial(root, scenarios) {
  const find = selector => root.querySelector(selector)
  const steps = [...root.querySelectorAll('[data-step]')]
  const progress = root.querySelectorAll('.progress li')
  const choices = [...root.querySelectorAll('.choices input')]
  const topics = root.querySelectorAll('[data-topic]')
  const results = find('.results')
  const prompt = find('textarea')
  const selected = () => choices.filter(input => input.checked)
  let topic = 0

  function showStep(index) {
    steps.forEach((step, i) => {
      step.hidden = index !== i
      if (index === i) progress[i].setAttribute('aria-current', 'step')
      else progress[i].removeAttribute('aria-current')
      progress[i].classList.toggle('done', i < index)
    })
    const heading = steps[index].querySelector('h3')
    heading.focus({ preventScroll: true })
    const box = root.getBoundingClientRect()
    if (box.top < 70 || box.bottom > innerHeight) root.scrollIntoView({block:'start'})
  }

  function refreshChoices() {
    const checked = selected()
    find('[data-next]').disabled = !checked.length
    find('[data-count]').textContent = checked.length ? '' : '请至少选择一个服务'
    find('[data-recipients]').textContent = checked.map(input => input.closest('label').querySelector('img').alt).join('、')
  }

  function fill(index) {
    topic = index
    topics.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)))
    prompt.value = scenarios[index].querySelector('.prompt').lastChild.textContent
  }

  function send() {
    if (steps[1].hidden || !selected().length) return
    find('[data-question]').textContent = prompt.value
    const panes = scenarios[topic].querySelectorAll('.pane')
    results.replaceChildren()
    const checked = selected()
    checked.forEach(input => {
      const pane = panes[Number(input.value)].cloneNode(true)
      if (checked.length > 1) {
        const zoom = document.createElement('button')
        const name = pane.querySelector('.service').textContent
        zoom.textContent = '放大'
        zoom.setAttribute('aria-label', '放大 ' + name + ' 的回答')
        zoom.addEventListener('click', () => {
          const expanded = pane.classList.toggle('expanded')
          for (const item of results.children) item.hidden = expanded && item !== pane
          zoom.textContent = expanded ? '还原' : '放大'
          zoom.setAttribute('aria-label', expanded ? '还原全部回答' : '放大 ' + name + ' 的回答')
        })
        pane.querySelector('.service').append(zoom)
      }
      results.append(pane)
    })
    showStep(2)
  }

  choices.forEach(input => input.addEventListener('change', refreshChoices))
  topics.forEach(button => button.addEventListener('click', () => fill(Number(button.dataset.topic))))
  find('[data-next]').addEventListener('click', () => showStep(1))
  root.querySelectorAll('[data-back]').forEach((button,i) => button.addEventListener('click', () => showStep(i)))
  find('[data-send]').addEventListener('click', send)
  root.addEventListener('keydown', event => {
    if (!steps[1].hidden && event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      send()
    }
  })
  find('[data-reset]').addEventListener('click', () => {
    choices.forEach(input => { input.checked = input.defaultChecked })
    results.replaceChildren()
    refreshChoices()
    fill(0)
    showStep(0)
  })
  refreshChoices()
  fill(0)
  progress[0].setAttribute('aria-current', 'step')
  root.hidden = false
}

document.querySelectorAll('[data-comparison]').forEach(setupComparison)
setupTutorial(document.querySelector('[data-tutorial]'), document.querySelectorAll('#cases .exchange'))

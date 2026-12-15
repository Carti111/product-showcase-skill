for (const group of document.querySelectorAll('[data-cases]')) {
  const picker = group.querySelector('[role=group]')
  const buttons = picker.querySelectorAll('button')
  function select(active) {
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button === active))
      document.getElementById(button.getAttribute('aria-controls')).hidden = button !== active
    })
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button)))
  select(buttons[0])
  picker.hidden = false
}
for (const bar of document.querySelectorAll('[data-stepper]')) {
  const steps = bar.parentElement.querySelectorAll('li')
  const [prev,next] = bar.querySelectorAll('button')
  let index = 0
  function show(i) {
    index = i
    steps.forEach((step,j) => {
      step.hidden = i !== j
      step.value = j + 1
    })
    prev.disabled = i === 0
    next.textContent = i === steps.length - 1 ? '重新开始' : '下一步'
    bar.querySelector('output').textContent = (i + 1) + ' / ' + steps.length
  }
  prev.onclick = () => show(Math.max(0,index - 1))
  next.onclick = () => show((index + 1) % steps.length)
  bar.previousElementSibling.setAttribute('aria-live','polite')
  bar.hidden = false
  show(0)
}

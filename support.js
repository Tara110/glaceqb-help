const pin = document.querySelector('#pin')
const message = document.querySelector('#message')
const dialog = document.querySelector('dialog')
document.querySelector('#help').onclick = () => dialog.showModal()
dialog.querySelector('button').onclick = () => dialog.close()

const boxes = Array.from({length:6}, () => {
  const box = document.createElement('span')
  box.setAttribute('aria-hidden','true')
  pin.parentElement.append(box)
  return box
})
function render(){
  boxes.forEach((box,i) => {
    box.textContent = pin.value[i] || ''
    box.classList.toggle('active', i === Math.min(pin.selectionStart,5))
  })
}
pin.oninput = () => {
  pin.value = pin.value.replace(/\D/g,'').slice(0,6)
  message.textContent = ''
  render()
}
pin.onclick = e => {
  const i = Math.min(pin.value.length,Math.floor(6*e.offsetX/pin.clientWidth))
  pin.setSelectionRange(i,i+1)
  render()
}
document.addEventListener('selectionchange',render)
pin.form.onsubmit = e => {
  if (!pin.validity.valid || !pin.value) {
    e.preventDefault()
    message.textContent = 'Enter all six digits to continue.'
    pin.focus()
  }
}
const errors = {
  missing:'Ask your technician for a support code.',
  expired:'This code expired. Ask for a new code.',
  alreadyused:'This code was already used. Ask for a new code.',
  invalid:'Check your code and try again.',
  error:'Check your code and try again.'
}
const error = location.search.match(/pincode_(missing|expired|alreadyused|invalid|error)/i)
if(error) message.textContent = errors[error[1].toLowerCase()]
window.onpageshow = () => {pin.value = ''; render()}

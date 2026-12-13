const articles = [...document.querySelectorAll('article')]
const tabs = [...document.querySelectorAll('.tabs button')]
const search = document.querySelector('input')
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const texts = articles.map(el => normalize(el.textContent + ' ' + el.id))
let selected = 0
function filter() {
  const terms = normalize(search.value.trim()).split(/\s+/)
  tabs.forEach((b,i) => b.setAttribute('aria-pressed', String(selected===i)))
  let count = 0
  articles.forEach((el,i) => {
    el.hidden = (selected !== 0 && el.dataset.topic !== tabs[selected].textContent) || !terms.every(q=>texts[i].includes(q))
    if (!el.hidden) count++
  })
  document.querySelector('#empty').hidden = count>0
  document.querySelector('#result').textContent = selected || search.value.trim() ? count+' of '+articles.length+' papers' : ''
}
function reset() { search.value=''; selected=0; filter() }
search.addEventListener('input',filter)
tabs.forEach((btn,i) => btn.addEventListener('click',()=>{selected=i;filter()}))
document.querySelector('#empty button').addEventListener('click',()=>{reset();search.focus()})
function deepLink(){
  const el = document.getElementById(location.hash.slice(1))
  if(el?.matches('article')){
    if(el.hidden) reset()
    el.querySelector('details').open=true
    el.scrollIntoView()
  }
}
window.addEventListener('hashchange',deepLink)
filter()
deepLink()

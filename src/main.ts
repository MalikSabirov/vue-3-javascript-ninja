// import { createApp } from 'vue'
// import { createPinia } from 'pinia'

// import App from './App.vue'
// import router from './router'

// const app = createApp(App)

// app.use(createPinia())
// app.use(router)

// app.mount('#app')
const counterButton = document.querySelector('button#counter') as Element;
const resetButton = document.querySelector('button#reset') as Element;

let counter = 0

const isBigCounter = () => {
  return counter > 10
}

const renderCounter = () => {
  counterButton.innerHTML = `Счётчик: ${counter}`

  counterButton.classList.toggle("red", isBigCounter())
}

const increaseCounter = () => {
  counter = counter + 1

  renderCounter()
}

const resetCounter = () => {
  counter = 0
  renderCounter()
}

counterButton.addEventListener('click', () => {
  increaseCounter()

})

resetButton.addEventListener('click', () => {
  resetCounter()
})
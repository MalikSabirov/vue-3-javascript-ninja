<script setup>
const counterButton = document.querySelector('button#counter')
const resetButton = document.querySelector('button#counter')

let counter = 0

const renderCounter = () => {
  counterButton.innerHTML = `Счётчик: ${counter}`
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
</script>

<template></template>

<style scoped></style>

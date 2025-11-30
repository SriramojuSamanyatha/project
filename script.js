const button = document.getElementById("myButton")
const form = document.getElementById("form")

button.addEventListener('click',() => {
    form.scrollIntoView({behavior:'smooth'})
})
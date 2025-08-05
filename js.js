let soat = document.querySelector("#hours")
let minutlar = document.querySelector("#minutes")
let sekundlar = document.querySelector("#seconds")

let minut = 0
let hour = 0
let second = 0

setInterval(() => {
    second++
    if (second === 59) {
        second = 0
        minut++
    }
    sekundlar.innerHTML = second
}, 1000)
setInterval(() => {
    if (second === 59) {
        second = 0
        minut++
    }
    minutlar.innerHTML = minut
}, 1000)
setInterval(() => {
    if (minut === 59) {
        minut = 0
        hour++
    }
    soat.innerHTML = hour
}, 1000)
setInterval(() => {
    if (hour === 24) {
        hour = 0
    }
    soat.innerHTML = hour
}, 1000)

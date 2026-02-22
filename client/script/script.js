const CONTAINER = document.querySelector(".users")
const BUTTON = document.querySelector(".add")
const INPUT1 = document.querySelector(".search1")
const INPUT2 = document.querySelector(".search2")
const INPUT3 = document.querySelector(".search3")

const getData = async (url) => {
    const data = await fetch(url)
    const obj = data.json()
    return obj
}

const deleteElement = (event) => {
    let id = event.target.parentElement.id
    event.target.parentElement.remove()

    fetch("http://localhost:3000/USERS/" + String(id), { method: 'DELETE' })
}

const displayData = (arr, container) => {
    arr.forEach(element => {
        const div = document.createElement("div")
        div.innerHTML = `
            <span>${element.name}</span>
            <span>${element.age}</span>
            <span>${element.from}</span>
            <button>+</button>
        `
        div.classList.add("user")
        div.id = element.id
        div.querySelector("button").addEventListener("click", deleteElement)
        container.appendChild(div)
    });
}

const clearDisplay = (container) => {
    container.innerHTML = ""
}

async function start() {
    let data = await getData("http://localhost:3000/USERS")
    displayData(data["USERS"], CONTAINER)
}

const search = async () => {
    clearDisplay(CONTAINER)
    let data = await getData("http://localhost:3000/USERS/search?name=" + String(INPUT1.value) + "&city=" + String(INPUT2.value) + "&age=" + String(INPUT3.value))
    displayData(data["USERS"], CONTAINER)
}

document.addEventListener("DOMContentLoaded", (event) => {
    start()
    BUTTON.addEventListener("click", () => {
        const name = document.querySelector(".name").value
        const city = document.querySelector(".city").value
        const age = document.querySelector(".age").value

        const body = {
            name: name,
            from: city,
            age: age
        }

        fetch("http://localhost:3000/USERS", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        })
    })

    INPUT1.addEventListener("input", async (event) => {
        await search()
    })
    INPUT2.addEventListener("input", async (event) => {
        await search()
    })
    INPUT3.addEventListener("input", async (event) => {
        await search()
    })
});
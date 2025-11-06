import { setupBird, updateBird, getBirdRect } from "./bird.js"
import { setupPipes, getPassedPipeCount, getPipeRects, updatePipe } from "./pipe.js"

const title = document.querySelector("[data-title]")
const subTitle = document.querySelector("[data-subtitle]")

let lastTime = null

setupBird()
document.addEventListener("keypress", handleStart, { once: true })

function updateLoop(time) {
    if (lastTime == null) {
        lastTime = time
        window.requestAnimationFrame(updateLoop)
        return
    }
    const delta = time - lastTime
    updateBird(delta)
    updatePipe(delta)
    if (checkLose()) return handleLose()
    lastTime = time 
    window.requestAnimationFrame(updateLoop)
}

function handleStart() {
    title.classList.add("hide")
    lastTime = null
    setupBird()
    setupPipes()
    window.requestAnimationFrame(updateLoop)
}

function handleLose() {
    setTimeout(() => {
        title.classList.remove("hide")
        subTitle.classList.remove("hide")
        subTitle.textContent = `${getPassedPipeCount()} Pipes`
        document.addEventListener("keypress", handleStart, { once: true })
    }, 150)
}

function checkLose() {
    const birdRect = getBirdRect()
    const insidePipe = getPipeRects().some(rect => isCollision(birdRect, rect))
    const outsideWorld = birdRect.top < 0 || birdRect.bottom > window.innerHeight
    console.log("outsideWorld:" + outsideWorld)
    console.log("insidePipe:" + insidePipe)
    return outsideWorld || insidePipe
}

function isCollision(rect1, rect2) {
    return (
        rect1.left < rect2.right &&
        rect1.top < rect2.bottom &&
        rect1.right > rect2.left &&
        rect1.bottom > rect2.top
    )
}

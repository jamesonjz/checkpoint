radio.onReceivedNumber(function (receivedNumber) {
    if (secret == receivedNumber) {
        basic.showIcon(IconNames.Heart)
        radio.sendValue("checkpoint", 1)
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == "checkpoint") {
        basic.showNumber(value)
        basic.showNumber(input.runningTime())
    }
})
let secret = 0
secret = randint(0, 1000)
radio.setGroup(128)
basic.forever(function () {
    radio.sendNumber(secret)
})

function car_direction() {
    
    if (STR == "0501") {
        Acebott.moveTime(Acebott.Direction.forward, speed)
    }
    
    if (STR == "0502") {
        Acebott.moveTime(Acebott.Direction.backward, speed)
    }
    
    if (STR == "0503") {
        Acebott.moveTime(Acebott.Direction.left, speed)
    }
    
    if (STR == "0504") {
        Acebott.moveTime(Acebott.Direction.right, speed)
    }
    
    if (STR == "0500") {
        Acebott.stopcar()
    }
    
    if (STR == "06130") {
        speed = 40
    }
    
    if (STR == "06190") {
        speed = 60
    }
    
    if (STR == "06255") {
        speed = 100
    }
    
}

function Color_tracking() {
    
    //  获取当前识别到的颜色位置信息
    Colour_X = parseFloat(AIVISION.get_code_data(AIVISION.CodeData.CenterX))
    Colour_H = parseFloat(AIVISION.get_code_data(AIVISION.CodeData.W)) + parseFloat(AIVISION.get_code_data(AIVISION.CodeData.H))
    if (0 < Colour_X && Colour_X < 120) {
        Acebott.moveTime(Acebott.Direction.left, 15)
    } else if (Colour_X > 220) {
        Acebott.moveTime(Acebott.Direction.right, 15)
    } else if (Colour_X < 220 && Colour_X > 120) {
        Acebott.stopcar()
    }
    
    if (Colour_H > 180) {
        Acebott.moveTime(Acebott.Direction.backward, 40)
    } else if (0 < Colour_H && Colour_H < 120) {
        Acebott.moveTime(Acebott.Direction.forward, 40)
    } else if (Colour_H < 230 && Colour_H > 180) {
        Acebott.stopcar()
    }
    
    AIVISION.clearSerialBuffer()
    basic.pause(100)
}

bluetooth.onBluetoothConnected(function on_bluetooth_connected() {
    basic.showIcon(IconNames.Yes)
})
bluetooth.onBluetoothDisconnected(function on_bluetooth_disconnected() {
    basic.pause(100)
    basic.showIcon(IconNames.No)
})
function LineFllowing() {
    if (v < -5) {
        Acebott.motors(L + 10, R)
    } else if (v > 5) {
        Acebott.motors(L, R + 10)
    } else {
        Acebott.moveTime(Acebott.Direction.forward, 8)
    }
    
}

function emoji() {
    
    if (STR.includes("0801")) {
        LED_emoji = STR.substr(4, STR.length - 4)
        Acebott.ledMatrixShowHex(parseFloat(LED_emoji))
    }
    
}

function TrafficSign() {
    if (AIVISION.get_code_data(AIVISION.CodeData.Tag) == "Go_Straight") {
        Acebott.moveTime(Acebott.Direction.forward, 60)
        basic.pause(500)
    }
    
    if (AIVISION.get_code_data(AIVISION.CodeData.Tag) == "Turn_Right") {
        Acebott.moveTime(Acebott.Direction.right, 60)
        basic.pause(500)
    }
    
    if (AIVISION.get_code_data(AIVISION.CodeData.Tag) == "Turn_Left") {
        Acebott.moveTime(Acebott.Direction.left, 60)
        basic.pause(500)
    }
    
    if (AIVISION.get_code_data(AIVISION.CodeData.Tag) == "Turn_Around") {
        Acebott.moveTime(Acebott.Direction.forward, 60)
        basic.pause(500)
        Acebott.moveTime(Acebott.Direction.right, 70)
        basic.pause(1100)
    }
    
    if (AIVISION.get_code_data(AIVISION.CodeData.Tag) == "Throughout") {
        Acebott.stopcar()
    }
    
    AIVISION.clearSerialBuffer()
    Acebott.stopcar()
}

bluetooth.onUartDataReceived(serial.delimiters(Delimiters.Hash), function on_uart_data_received() {
    
    STR = bluetooth.uartReadUntil(serial.delimiters(Delimiters.Hash))
    car_direction()
    emoji()
})
function K210_State() {
    
    if (STR == "1000") {
        AIVISION.K210_Menu()
        Acebott.stopcar()
        go = 0
        color_result = "n"
    }
    
    if (STR == "1001") {
        if (AIVISION.recognize_code(AIVISION.RecognitionMode.QRCode)) {
            
        }
        
    }
    
    if (STR == "1002") {
        if (AIVISION.recognize_code(AIVISION.RecognitionMode.Barcode)) {
            
        }
        
    }
    
    if (STR == "1003") {
        if (AIVISION.recognize_code(AIVISION.RecognitionMode.Number)) {
            
        }
        
    }
    
    if (STR == "10041") {
        if (color_result == "Red") {
            Color_tracking()
            //  更新最后一次识别时间
            lastRecognitionTime = input.runningTime()
        } else if (input.runningTime() - lastRecognitionTime > 200) {
            Acebott.stopcar()
        }
        
    } else if (STR == "10042") {
        if (color_result == "Green") {
            Color_tracking()
            //  更新最后一次识别时间
            lastRecognitionTime = input.runningTime()
        } else if (input.runningTime() - lastRecognitionTime > 200) {
            Acebott.stopcar()
        }
        
    } else if (STR == "10043") {
        if (color_result == "Blue") {
            Color_tracking()
            //  更新最后一次识别时间
            lastRecognitionTime = input.runningTime()
        } else if (input.runningTime() - lastRecognitionTime > 200) {
            Acebott.stopcar()
        }
        
    }
    
    if (STR == "1005") {
        if (AIVISION.recognize_code(AIVISION.RecognitionMode.Image)) {
            
        }
        
    }
    
    if (STR == "1006") {
        if (AIVISION.recognize_color(AIVISION.ColorSelection.All)) {
            
        }
        
    }
    
    if (STR == "1007") {
        if (AIVISION.recognize_code(AIVISION.RecognitionMode.VisualPatrol)) {
            v = parseFloat(AIVISION.get_code_data(AIVISION.CodeData.Angle))
            if (v < 52) {
                L = Math.constrain(50 - v, 0, 100)
                R = Math.constrain(50 + v, 0, 100)
                LineFllowing()
            }
            
        }
        
    }
    
    if (STR == "1008") {
        if (AIVISION.recognize_code(AIVISION.RecognitionMode.TrafficCard)) {
            TrafficSign()
        }
        
    }
    
    if (STR == "1009") {
        if (AIVISION.recognize_code(AIVISION.RecognitionMode.MachineLearning)) {
            
        }
        
    }
    
    if (STR == "1010") {
        if (AIVISION.recognize_code(AIVISION.RecognitionMode.Face)) {
            
        }
        
    }
    
    if (STR.includes("1011")) {
        K210_R = STR.substr(4, STR.length - 4)
        AIVISION.K210_RGB_lights(parseFloat(K210_R), parseFloat(k210_G), parseFloat(K210_B))
    }
    
    if (STR.includes("1012")) {
        k210_G = STR.substr(4, STR.length - 4)
        AIVISION.K210_RGB_lights(parseFloat(K210_R), parseFloat(k210_G), parseFloat(K210_B))
    }
    
    if (STR.includes("1013")) {
        K210_B = STR.substr(4, STR.length - 4)
        AIVISION.K210_RGB_lights(parseFloat(K210_R), parseFloat(k210_G), parseFloat(K210_B))
    }
    
}

let K210_B = ""
let k210_G = ""
let K210_R = ""
let lastRecognitionTime = 0
let color_result = ""
let go = 0
let LED_emoji = ""
let R = 0
let L = 0
let v = 0
let Colour_H = 0
let Colour_X = 0
let speed = 0
let STR = ""
STR = ""
speed = 60
bluetooth.startUartService()
AIVISION.K210_Init()
basic.forever(function on_forever() {
    K210_State()
})
loops.everyInterval(100, function on_every_interval() {
    
    if (STR == "10041" || (STR == "10042" || STR == "10043")) {
        if (AIVISION.recognize_color(AIVISION.ColorSelection.All)) {
            color_result = AIVISION.get_code_data(AIVISION.CodeData.Tag)
        } else {
            Colour_H = -1
            Colour_X = -1
            color_result = "n"
            Acebott.stopcar()
        }
        
    }
    
})

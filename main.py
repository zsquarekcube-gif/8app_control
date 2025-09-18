def car_direction():
    global speed
    if STR == "0501":
        Acebott.move_time(Acebott.Direction.FORWARD, speed)
    if STR == "0502":
        Acebott.move_time(Acebott.Direction.BACKWARD, speed)
    if STR == "0503":
        Acebott.move_time(Acebott.Direction.LEFT, speed)
    if STR == "0504":
        Acebott.move_time(Acebott.Direction.RIGHT, speed)
    if STR == "0500":
        Acebott.stopcar()
    if STR == "06130":
        speed = 40
    if STR == "06190":
        speed = 60
    if STR == "06255":
        speed = 100
def Color_tracking():
    global Colour_X, Colour_H
    # 获取当前识别到的颜色位置信息
    Colour_X = parse_float(AIVISION.get_code_data(AIVISION.CodeData.CENTER_X))
    Colour_H = parse_float(AIVISION.get_code_data(AIVISION.CodeData.W)) + parse_float(AIVISION.get_code_data(AIVISION.CodeData.H))
    if 0 < Colour_X and Colour_X < 120:
        Acebott.move_time(Acebott.Direction.LEFT, 15)
    elif Colour_X > 220:
        Acebott.move_time(Acebott.Direction.RIGHT, 15)
    elif Colour_X < 220 and Colour_X > 120:
        Acebott.stopcar()
    if Colour_H > 180:
        Acebott.move_time(Acebott.Direction.BACKWARD, 40)
    elif 0 < Colour_H and Colour_H < 120:
        Acebott.move_time(Acebott.Direction.FORWARD, 40)
    elif Colour_H < 230 and Colour_H > 180:
        Acebott.stopcar()
    AIVISION.clear_serial_buffer()
    basic.pause(100)

def on_bluetooth_connected():
    basic.show_icon(IconNames.YES)
bluetooth.on_bluetooth_connected(on_bluetooth_connected)

def on_bluetooth_disconnected():
    basic.pause(100)
    basic.show_icon(IconNames.NO)
bluetooth.on_bluetooth_disconnected(on_bluetooth_disconnected)

def LineFllowing():
    if v < -5:
        Acebott.motors(L + 10, R)
    elif v > 5:
        Acebott.motors(L, R + 10)
    else:
        Acebott.move_time(Acebott.Direction.FORWARD, 8)
def emoji():
    global LED_emoji
    if STR.includes("0801"):
        LED_emoji = STR.substr(4, len(STR) - 4)
        Acebott.led_matrix_show_hex(parse_float(LED_emoji))
def TrafficSign():
    if AIVISION.get_code_data(AIVISION.CodeData.TAG) == "Go_Straight":
        Acebott.move_time(Acebott.Direction.FORWARD, 60)
        basic.pause(500)
    if AIVISION.get_code_data(AIVISION.CodeData.TAG) == "Turn_Right":
        Acebott.move_time(Acebott.Direction.RIGHT, 60)
        basic.pause(500)
    if AIVISION.get_code_data(AIVISION.CodeData.TAG) == "Turn_Left":
        Acebott.move_time(Acebott.Direction.LEFT, 60)
        basic.pause(500)
    if AIVISION.get_code_data(AIVISION.CodeData.TAG) == "Turn_Around":
        Acebott.move_time(Acebott.Direction.FORWARD, 60)
        basic.pause(500)
        Acebott.move_time(Acebott.Direction.RIGHT, 70)
        basic.pause(1100)
    if AIVISION.get_code_data(AIVISION.CodeData.TAG) == "Throughout":
        Acebott.stopcar()
    AIVISION.clear_serial_buffer()
    Acebott.stopcar()

def on_uart_data_received():
    global STR
    STR = bluetooth.uart_read_until(serial.delimiters(Delimiters.HASH))
    car_direction()
    emoji()
bluetooth.on_uart_data_received(serial.delimiters(Delimiters.HASH), on_uart_data_received)

def K210_State():
    global go, color_result, lastRecognitionTime, v, L, R, K210_R, k210_G, K210_B
    if STR == "1000":
        AIVISION.K210_Menu()
        Acebott.stopcar()
        go = 0
        color_result = "n"
    if STR == "1001":
        if AIVISION.recognize_code(AIVISION.RecognitionMode.QR_CODE):
            pass
    if STR == "1002":
        if AIVISION.recognize_code(AIVISION.RecognitionMode.BARCODE):
            pass
    if STR == "1003":
        if AIVISION.recognize_code(AIVISION.RecognitionMode.NUMBER):
            pass
    if STR == "10041":
        if color_result == "Red":
            Color_tracking()
            # 更新最后一次识别时间
            lastRecognitionTime = input.running_time()
        elif input.running_time() - lastRecognitionTime > 200:
            Acebott.stopcar()
    elif STR == "10042":
        if color_result == "Green":
            Color_tracking()
            # 更新最后一次识别时间
            lastRecognitionTime = input.running_time()
        elif input.running_time() - lastRecognitionTime > 200:
            Acebott.stopcar()
    elif STR == "10043":
        if color_result == "Blue":
            Color_tracking()
            # 更新最后一次识别时间
            lastRecognitionTime = input.running_time()
        elif input.running_time() - lastRecognitionTime > 200:
            Acebott.stopcar()
    if STR == "1005":
        if AIVISION.recognize_code(AIVISION.RecognitionMode.IMAGE):
            pass
    if STR == "1006":
        if AIVISION.recognize_color(AIVISION.ColorSelection.ALL):
            pass
    if STR == "1007":
        if AIVISION.recognize_code(AIVISION.RecognitionMode.VISUAL_PATROL):
            v = parse_float(AIVISION.get_code_data(AIVISION.CodeData.ANGLE))
            if v < 52:
                L = Math.constrain(50 - v, 0, 100)
                R = Math.constrain(50 + v, 0, 100)
                LineFllowing()
    if STR == "1008":
        if AIVISION.recognize_code(AIVISION.RecognitionMode.TRAFFIC_CARD):
            TrafficSign()
    if STR == "1009":
        if AIVISION.recognize_code(AIVISION.RecognitionMode.MACHINE_LEARNING):
            pass
    if STR == "1010":
        if AIVISION.recognize_code(AIVISION.RecognitionMode.FACE):
            pass
    if STR.includes("1011"):
        K210_R = STR.substr(4, len(STR) - 4)
        AIVISION.K210_RGB_lights(parse_float(K210_R),
            parse_float(k210_G),
            parse_float(K210_B))
    if STR.includes("1012"):
        k210_G = STR.substr(4, len(STR) - 4)
        AIVISION.K210_RGB_lights(parse_float(K210_R),
            parse_float(k210_G),
            parse_float(K210_B))
    if STR.includes("1013"):
        K210_B = STR.substr(4, len(STR) - 4)
        AIVISION.K210_RGB_lights(parse_float(K210_R),
            parse_float(k210_G),
            parse_float(K210_B))
K210_B = ""
k210_G = ""
K210_R = ""
lastRecognitionTime = 0
color_result = ""
go = 0
LED_emoji = ""
R = 0
L = 0
v = 0
Colour_H = 0
Colour_X = 0
speed = 0
STR = ""
STR = ""
speed = 60
bluetooth.start_uart_service()
AIVISION.K210_Init()

def on_forever():
    K210_State()
basic.forever(on_forever)

def on_every_interval():
    global color_result, Colour_H, Colour_X
    if STR == "10041" or (STR == "10042" or STR == "10043"):
        if AIVISION.recognize_color(AIVISION.ColorSelection.ALL):
            color_result = AIVISION.get_code_data(AIVISION.CodeData.TAG)
        else:
            Colour_H = -1
            Colour_X = -1
            color_result = "n"
            Acebott.stopcar()
loops.every_interval(100, on_every_interval)

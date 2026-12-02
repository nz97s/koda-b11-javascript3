```mermaid
flowchart TD

start@{ shape: "sm-circ", label: "S"}
input@{ shape: "lean-r", label: "celcius"}
var@{ shape: "lean-r",label: "temp"}
proces1@{ shape: "rect", label: "celcius -> Farenheit (((9/5)*celcius) + 32)"}
proces2@{ shape: "rect", label: "celcius -> Kelvin (celcius + 273.15)"}
proces3@{ shape: "rect", label: "celcius -> Reamur ((4/5) * celcius)"}
output@{ shape: "rect", label: "℃,℉,K,°R"}
stop@{ shape : "framed-circle", lebel: "St"}

start --> input --> var --> proces1 --> proces2 --> proces3 --> output --> stop
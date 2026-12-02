```mermaid
flowchart TD

start@{ shape: "sm-circ", label: "S"}
input@{ shape: "lean-r", label: "celcius"}
var@{ shape: "lean-r",label: "temp"}
proces1@{ shape: "rect", label: "f :[{farenheit : ((9/5)*celcius) + 32}]"}
proces2@{ shape: "rect", label: "k : [{kelvin : celcius + 273.15}]"}
proces3@{ shape: "rect", label: "r : [{reamur : (4/5) * celcius}]"}
output@{ shape: "lean-r", label: "celcius + ℃"}
output2@{ shape: "lean-r", label: "temp.f[0].farenheit + ℉"}
output3@{ shape: "lean-r", label: "temp.k[0].kelvin +  K"}
output4@{ shape : "lean-r", label : "temp.r[0].reamur + °R"}
stop@{ shape: framed-circle, label: "St"}

start --> input --> var --> proces1 --> proces2 --> 
proces3 --> output --> stop
proces3 --> output2 --> stop
proces3 --> output3 --> stop
proces3 --> output4 --> stop

```mermaid
flowchart TD

start@{ shape: "sm-circ", label: "S"}
input@{ shape: "lean-r", label: "celcius"}
choice@{ shape: "lean-r", label: "choice"}
var@{ shape: "rect",label: "temp"}
if@{ shape: "diamond", label: "celcius == null"}
switch@{ shape: "diamond", label: "choice == 1"}
switch2@{ shape: "diamond", label: "choice == 2"}
switch3@{ shape: "diamond", label: "choice == 3"}
switch4@{ shape: "diamond", label: "choice == 4"}
else@{ shape: "lean-r", label: "\"Suhu dan pilihan tidak valid\""}
proces1@{ shape: "rect", label: "temp.f[0].farenheit = ((9/5)*celcius) + 32"}
proces2@{ shape: "rect", label: "temp.k[0].kelvin =celcius + 273.15"}
proces3@{ shape: "rect", label: "temp.r[0].reamur = celcius + 273.15"}
output@{ shape: "lean-r", label: "celcius + \"℃\""}
output2@{ shape: "lean-r", label: "temp.f[0].farenheit + \"℉\""}
output3@{ shape: "lean-r", label: "temp.k[0].kelvin +  \"K\""}
output4@{ shape : "lean-r", label : "temp.r[0].reamur + \"°R\""}
output5@{ shape : "lean-r", label : "\"Suhu yang dimasukkan tidak valid!!!\""}
stop@{ shape: framed-circle, label: "St"}

start --> input --> choice --> 
var --> proces1 --> proces2 --> proces3 --> if
if -- TRUE ---> output5 --> stop
if -- FALSE --> switch -- TRUE --> output --> stop
switch -- FALSE --> switch1 -- TRUE --> output1 --> stop
switch1 -- FALSE --> switch2 -- TRUE --> output2 --> stop
switch2 -- FALSE --> switch3 -- TRUE --> output3 --> stop
switch -- FALSE --> switch4 -- TRUE --> output4 --> stop
switch4 -- FALSE --> else --> output5 --> stop 



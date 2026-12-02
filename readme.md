```mermaid
flowchart TD

start@{ shape: "sm-circ", label: "S"}
input@{ shape: "lean-r", label: "celcius"}
choice@{ shape: "lean-r", label: "choice = 2"}
var@{ shape: "lean-r",label: "temp"}
if@{ shape: "diamond", label: "celcius == null"}
elif@{ shape: "diamond", label: "choice == 1"}
elif2@{ shape: "diamond", label: "choice == 2"}
elif3@{ shape: "diamond", label: "choice == 3"}
elif4@{ shape: "diamond", label: "choice == 4"}
else@{ shape: "rect", label: "Suhu dan pilihan tidak valid"}
proces1@{ shape: "rect", label: "f :[{farenheit : ((9/5)*celcius) + 32}]"}
proces2@{ shape: "rect", label: "k : [{kelvin : celcius + 273.15}]"}
proces3@{ shape: "rect", label: "r : [{reamur : (4/5) * celcius}]"}
output@{ shape: "lean-r", label: "celcius + ℃"}
output2@{ shape: "lean-r", label: "temp.f[0].farenheit + ℉"}
output3@{ shape: "lean-r", label: "temp.k[0].kelvin +  K"}
output4@{ shape : "lean-r", label : "temp.r[0].reamur + °R"}
output5@{ shape : "lean-r", label : "Suhu yang dimasukkan tidak valid!!!"}
stop@{ shape: framed-circle, label: "St"}

start --> input --> choice --> 
temp --> proces1 --> if
temp --> proces2 --> if
temp --> proces3 --> if
if -- TRUE ---> output5
if -- FALSE --> elif -- TRUE --> output --> stop
elif -- FALSE --> elif2 -- TRUE --> output2 --> stop
elif2 -- FALSE --> elif3 -- TRUE --> output3 --> stop
elif3 -- FALSE --> elif4 -- TRUE --> output4 --> stop
elif4 -- FALSE --> else --> output5 --> stop
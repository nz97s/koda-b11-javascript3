//Membuat Konversi Suhu dengan array dan obj

let celcius = 15
let temp = {
    f :[{farenheit : ((9/5)*celcius) + 32}],
    k : [{kelvin : celcius + 273.15}],
    r : [{reamur : (4/5) * celcius}]
}

console.log(celcius + "℃")
console.log(temp.f[0].farenheit + "℉")
console.log(temp.k[0].kelvin + " K")
console.log(temp.r[0].reamur + "°R")
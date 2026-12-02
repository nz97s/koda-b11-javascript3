//Membuat Konversi Suhu dengan array dan obj

let celcius = 15
let choice = 2
let temp = {
    f :[{farenheit : ((9/5)*celcius) + 32}],
    k : [{kelvin : celcius + 273.15}],
    r : [{reamur : (4/5) * celcius}]
}

if (celcius == null) {
    console.log("Suhu yang dimasukkan tidak valid!!!")
} else {
    switch (choice) {
    case 1:
        console.log(celcius + "℃")
        break
    case 2:
        console.log(temp.f[0].farenheit + "℉")
        break
    case 3:
        console.log(temp.k[0].kelvin + " K")
        break
    case 4:
        console.log(temp.r[0].reamur + "°R")
        break
    default:
          console.log("Suhu dan pilihan tidak valid")
}
}


    
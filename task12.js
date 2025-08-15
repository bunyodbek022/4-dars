function task12() {
    let age = Number(prompt("Necha yoshsiz:"))
    let carType = prompt("Moshina turi:")
    if (age>=18){
        return `Siz ${carType} mashinadan foydalana olasiz`
    }else{
        return `15 sutka yoki jarimaga kettiz`
    }
}
alert(task12())

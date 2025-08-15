function task18(){
    let mainSumma = Number(prompt("Necha pul kiritasiz: "))
    let persentage = Number(prompt("Qancha foizli: "))
    let year = Number(prompt("Necha yilga: "))
    return `${(mainSumma*persentage*year)/100} so'm`
}
alert(task18())
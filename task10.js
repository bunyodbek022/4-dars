function task10() {
    let tezlik = Number(prompt("Internet tezligini Mbpsda kiriting:"));

    if (tezlik < 50) {
        alert("Internet sekin");
    } else if (tezlik >= 50 && tezlik <= 100) {
        alert("Internet o'rtacha");
    } else if (tezlik > 100) {
        alert("Internet juda tez");
    } else {
        alert("Noto'g'ri qiymat kiritildi!");
    }
}

task10();

function task9() {
    let namlik = Number(prompt("Havoning namligini foizda kiriting:"));

    if (namlik < 30) {
        alert("Havo juda quruq.");
    } else if (namlik >= 30 && namlik <= 60) {
        alert("Havo qulay.");
    } else if (namlik > 60) {
        alert("Havo nam.");
    } else {
        alert("Noto'g'ri qiymat kiritildi!");
    }
}

task9();

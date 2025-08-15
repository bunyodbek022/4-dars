function task5() {
    let ball = Number(prompt("Imtihon ballini kiriting (0-100):"));

    if (ball >= 90 && ball <= 100) {
        alert("Sizning bahoingiz: A");
    } else if (ball >= 80 && ball <= 89) {
        alert("Sizning bahoingiz: B");
    } else if (ball >= 70 && ball <= 79) {
        alert("Sizning bahoingiz: C");
    } else if (ball >= 60 && ball <= 69) {
        alert("Sizning bahoingiz: D");
    } else if (ball >= 0 && ball < 60) {
        alert("Sizning bahoingiz: F");
    } else {
        alert("Noto'g'ri qiymat kiritildi!");
    }
}

task5();

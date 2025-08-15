function task14() {
    let a = Number(prompt("Birinchi sonni kiriting:"));
    let b = Number(prompt("Ikkinchi sonni kiriting:"));

    if (a > b) {
        alert(`${a} katta ${b} dan.`);
    } else if (b > a) {
        alert(`${b} katta ${a} dan.`);
    } else {
        alert("Ikkala son teng.");
    }
}

task14();

function task13() {
    let workTime = Number(prompt("How many time did you work:"));
    let hourSalary= Number(prompt("How much does the company pay you per hour:"));
    return `${workTime * hourSalary} so'm`
}
alert(task13()) 
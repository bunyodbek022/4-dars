function task16() {
    let purchase = prompt("Xarid qanchlik boldi: ") // oxirda so'm yozishingiz mumkin
    purchase_num = parseInt(purchase)
   if (purchase_num>=500000) {
        return (purchase_num * 9)/10
    }
    else{
        return purchase_num
    } 
}

alert(task16())
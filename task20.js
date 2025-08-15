function task20(){
    let array = []
    for (let index = 0; index < 3; index++) {
        array[index] = Number(prompt(`${index+1}-son: `))

    } 
    const max =Math.max(...array)
    return max;
}

alert(task20())
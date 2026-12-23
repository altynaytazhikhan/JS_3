const quantities = [0, 4, 5, 9, 10]
const unitPrice  = 100

function discountCalculator (quantity, unitPrice) {
    const total = quantity * unitPrice
    if (!Number.isFinite(quantity) || quantity < 0 ) {
        return "Error: Количество должно быть неотрицательным числом"
    }

    else if (!Number.isFinite(unitPrice) || unitPrice < 0 ) {
        return "Error: Цена должна быть неотрицательным числом"
    }

    else if (quantity>=10){
        const discount = total * 15 / 100
        const sum = total - discount
        return sum
    }
    else if(quantity>=5){
        const discount = total * 10 / 100
        const sum = total - discount
        return sum
    }
    else{
        return total
    }
}

for (const quantity of quantities) {
    console.log(discountCalculator(quantity, unitPrice));
}

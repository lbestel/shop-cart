//CASOS DE USO DOS ITENS
//Criar item com sub-total calculado

async function createItem(name, price, quantity){
    return {
        name,
        price,
        quantity,
        subtotal:() => price * quantity
    }
}

export default createItem

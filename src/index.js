import createItem from "./services/item.js"
import * as cartService from './services/cart.js'

const myCart = []
const myWhishList = []

const item1 = await createItem('Hot Wheels Ferrari', 20.99, 1)
const item2 = await createItem('Hot Wheels Lamborghini', 39.99, 3)

await cartService.addItem(myCart, item1)
await cartService.addItem(myCart, item2)

await cartService.removeItem(myCart, item2)




// await cartService.deleteItem(myCart, item2.name)
// await cartService.deleteItem(myCart, item1.name)

console.log('========================================')
console.log('Welcome to the your Shopee Cart!')
console.log('========================================')

await cartService.displayCart(myCart)
console.log('========================================')

await cartService.calculateTotal(myCart)
console.log('========================================')


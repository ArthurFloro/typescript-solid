import { Messagings } from "./messaging"
import { Order } from "./order"
import { Persistency } from "./persistency"
import { Product } from "./product"
import { ShoppingCart } from "./shopping-cart"

const shoppingCart = new ShoppingCart()
const messaging = new Messagings()
const persistency = new Persistency()
const order = new Order(shoppingCart, messaging, persistency)

shoppingCart.addItem(new Product('Camiseta', 49.91))
shoppingCart.addItem(new Product('Lápis', 10.95))

console.log(shoppingCart.items)
console.log(shoppingCart.total())
console.log(order.orderStatus)
order.checkout()
console.log(order.orderStatus)
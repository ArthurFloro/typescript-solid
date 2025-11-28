import { CartItem } from "./interfaces/cart-item"
import { OrderStatus } from "./interfaces/order-status"


export class ShoppingCart {
    private readonly _items: CartItem[] = []
    

    //constructor
    addItem(_item: CartItem): void {
        this._items.push(_item)
    }

    removeItem(index: number): void {
        // splice = remover 
        // removendo 1 item do index que eu quiser
        this._items.splice(index, 1)
    }

    get items(): Readonly<CartItem[]> {
        return this._items
    }


    total(): number {
        return + this._items.reduce((total, next) => total + next.price, 0).toFixed(2)
    }

    isEmpty(): boolean {
        return this._items.length === 0
    }

    clear(): void {
        console.log('Carrinho de compras foi limpo...')
        this._items.length = 0
    } 

}



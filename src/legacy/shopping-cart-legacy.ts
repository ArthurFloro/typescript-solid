type CartItem = {name: string, price: number} 
type OrderStatus = 'open' | 'closed'

export class ShoppingCartLegacy {
    private readonly _items: CartItem[] = []
    private _orderStatus: OrderStatus  = 'open'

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

    get orderStatus(): OrderStatus {
        return this._orderStatus
    }


    total(): number {
        return + this._items.reduce((total, next) => total + next.price, 0).toFixed(2)
    }

    checkout(): void {
        if (this.isEmpty()) {
            console.log('Seu carrinho esta vazio')
            return
        }

        this._orderStatus = 'closed'
        this.sendMessage(`Seu pedido com total de ${this.total()} foi recebido`)
        this.saveOrder()
        this.clear()
    }

    isEmpty(): boolean {
        return this._items.length === 0
    }

    sendMessage(msg: String): void {
        console.log('Mensagem enviadaa: ', msg)
    }

    saveOrder(): void {
        console.log('Pedido salvo com sucesso')
    }

    clear(): void {
        console.log('Carrinho de compras foi limpo...')
        this._items.length = 0
    } 

}

const shoppingCart = new ShoppingCartLegacy()
shoppingCart.addItem({
    name: 'Camiseta', 
    price: 19.9
})
shoppingCart.addItem({
    name: 'Cardeno', 
    price: 9.9
})

shoppingCart.addItem({
    name: 'Lápis', 
    price: 1.59
})

console.log(shoppingCart.items)
console.log(shoppingCart.total())
console.log(shoppingCart.orderStatus)
shoppingCart.checkout()
console.log(shoppingCart.orderStatus)

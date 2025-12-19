import React from 'react'

const CartContext = React.createContext()

class CartProvider extends React.Component {
  state = {cartCount: 0}

  incrementCart = () => {
    this.setState(prevState => ({
      cartCount: prevState.cartCount + 1,
    }))
  }

  decrementCart = () => {
    this.setState(prevState => {
      const {cartCount} = prevState
      return {
        cartCount: cartCount > 0 ? cartCount - 1 : 0,
      }
    })
  }

  render() {
    const {children} = this.props
    const {cartCount} = this.state

    return (
      <CartContext.Provider
        value={{
          cartCount,
          incrementCart: this.incrementCart,
          decrementCart: this.decrementCart,
        }}
      >
        {children}
      </CartContext.Provider>
    )
  }
}

export {CartProvider}
export default CartContext

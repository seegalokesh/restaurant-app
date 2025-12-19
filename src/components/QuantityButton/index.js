import React from 'react'
import CartContext from '../../context/CartContext'

class QuantityButton extends React.Component {
  state = {count: 0}

  onIncrement = () => {
    const {incrementCart} = this.context

    this.setState(prevState => ({
      count: prevState.count + 1,
    }))

    incrementCart()
  }

  onDecrement = () => {
    const {decrementCart} = this.context

    this.setState(prevState => {
      const {count} = prevState

      if (count > 0) {
        decrementCart()
        return {count: count - 1}
      }

      return null
    })
  }

  render() {
    const {count} = this.state

    return (
      <div className="quantity-btn">
        <button type="button" onClick={this.onDecrement}>
          -
        </button>
        <span>{count}</span>
        <button type="button" onClick={this.onIncrement}>
          +
        </button>
      </div>
    )
  }
}

QuantityButton.contextType = CartContext

export default QuantityButton

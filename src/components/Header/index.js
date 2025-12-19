import React from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

class Header extends React.Component {
  render() {
    const {cartCount} = this.context

    return (
      <div className="header">
        <h1>UNI Resto Cafe</h1>
        <div className="cart">
          🛒
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </div>
      </div>
    )
  }
}

Header.contextType = CartContext

export default Header

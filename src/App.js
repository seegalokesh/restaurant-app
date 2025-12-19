import React from 'react'
import {CartProvider} from './context/CartContext'
import Restaurant from './pages/Restaurant'
import './App.css'

class App extends React.Component {
  render() {
    return (
      <CartProvider>
        <Restaurant />
      </CartProvider>
    )
  }
}

export default App

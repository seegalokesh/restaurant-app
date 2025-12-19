import React from 'react'
import QuantityButton from '../QuantityButton'

class DishItem extends React.Component {
  render() {
    const {dish} = this.props

    return (
      <li className="dish-item">
        <div className="dish-left">
          <h3 className="dish-name">{dish.dish_name}</h3>
          <p className="dish-price">SAR {dish.dish_price}</p>
          <p className="dish-calories">{dish.dish_calories} calories</p>

          {dish.addonCat.length > 0 && (
            <p className="custom-text">Customizations available</p>
          )}

          {dish.dish_Availability ? (
            <QuantityButton />
          ) : (
            <p className="not-available">Not available</p>
          )}
        </div>

        <img
          src={dish.dish_image}
          alt={dish.dish_name}
          className="dish-image"
        />
      </li>
    )
  }
}

export default DishItem

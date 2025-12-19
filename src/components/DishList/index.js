import React from 'react'
import DishItem from '../DishItem'

class DishList extends React.Component {
  render() {
    const {dishes} = this.props

    return (
      <ul className="dish-list">
        {dishes.map(dish => (
          <DishItem key={dish.dish_id} dish={dish} />
        ))}
      </ul>
    )
  }
}

export default DishList

import React from 'react'
import './index.css'

class CategoryTabs extends React.Component {
  render() {
    const {categories, activeCategory, changeCategory} = this.props

    return (
      <div className="tabs-container">
        {categories.map(each => (
          <button
            key={each.menu_category_id}
            type="button"
            className={
              activeCategory.menu_category_id === each.menu_category_id
                ? 'active-tab'
                : ''
            }
            onClick={() => changeCategory(each)}
          >
            {each.menu_category}
          </button>
        ))}
      </div>
    )
  }
}

export default CategoryTabs

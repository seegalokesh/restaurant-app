import React from 'react'
import Header from '../../components/Header'
import CategoryTabs from '../../components/CategoryTabs'
import DishList from '../../components/DishList'

class Restaurant extends React.Component {
  state = {
    categories: [],
    activeCategory: null,
    isLoading: true,
  }

  componentDidMount() {
    this.getRestaurantData()
  }

  getRestaurantData = async () => {
    try {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )

      if (!response.ok) {
        throw new Error('API Failed')
      }

      const data = await response.json()

      if (data.length > 0 && data[0].table_menu_list.length > 0) {
        const menuList = data[0].table_menu_list

        this.setState({
          categories: menuList,
          activeCategory: menuList[0],
          isLoading: false,
        })
      } else {
        this.setState({isLoading: false})
      }
    } catch (error) {
      console.error(error)
      this.setState({isLoading: false})
    }
  }

  changeCategory = category => {
    this.setState({activeCategory: category})
  }

  render() {
    const {categories, activeCategory, isLoading} = this.state

    if (isLoading) {
      return <p style={{padding: '20px'}}>Loading...</p>
    }

    if (!activeCategory) {
      return <p style={{padding: '20px'}}>No Data Found</p>
    }

    return (
      <>
        <Header />
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          changeCategory={this.changeCategory}
        />
        <DishList dishes={activeCategory.category_dishes} />
      </>
    )
  }
}

export default Restaurant

import React, { useState } from 'react'
import style from './App.module.css'
import { data } from './components/Mockdata'
import DishCard from './components/DishCard'
import Filtering from './components/Filtering'

function App() {

  const [dishType, setDishType] = useState('all')
  const [vegFilter, setVegFilter] = useState('all')
  const [selected, setSelected] = useState([])
  const [remove, setRemove] = useState([])

  let filteredDish = data.filter(item => {
    const matchMealType = dishType === 'all' || item.mealType === dishType
    const matchVegType = vegFilter === 'all' || item.type === vegFilter
    return matchMealType && matchVegType
  })

  const count = (type)=> selected.filter((item)=>item.mealType === type).length
  
  return (
    <div>
      <img src='./bg.png' alt='image not found' id={style.im} />

      <Filtering setDishType={setDishType}
        setVegFilter={setVegFilter}
        count={count}
        selected={setSelected}
      />

      <div className={style.layout}>
        {filteredDish.length > 0 ?
          filteredDish.map((dish, index) => (
            <DishCard key={index}
              dishes={dish} 
              isselected={selected.some((item)=>item.id === dish.id)}
              setRemove={setRemove}
              setSelected={setSelected}
            />
          )) :
          <div className={style.notfound}>
            <p>No dishes found</p>
          </div>
        }
      </div>
    </div>
  )
}

export default App
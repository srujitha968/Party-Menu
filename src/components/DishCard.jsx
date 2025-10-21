import React, { useState } from 'react'
import style from '../css/dishcard.module.css'

function DishCard({ dishes, isselected, setSelected }) {

  const [showingredients, setShowingredients] = useState(false)

  if (showingredients) {
    return (
      <div className={style.ingredients}>
        <div>         
          <img src='https://th.bing.com/th/id/OIP.TxZEayil0ZmjIq5xnbnIrAAAAA?w=154&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' 
            alt='close'
            onClick={() => setShowingredients(false)} 
            className={style.img} 
          />
        </div>
        <div className={style.ingre}>
          <h2>Ingredients</h2>
          <b>
            {dishes.ingredients.map((ingredient, index) => (
              <p key={index}>{ingredient.name} : {ingredient.quantity}</p>))
            }
          </b>
        </div>
      </div>
    )
  } else {
    return (
      <div className={style.card}>
        <img src={dishes.image} 
          alt='image not found' 
          className={style.image} 
        />
        <h1 className={style.name}>{dishes.name}</h1>
        <span className={style.description}>{dishes.description}</span><br /><br />

        <div className={style.btns}>
          <button className={style.btn} onClick={() => setShowingredients(true)} >Ingredients</button>
          {isselected ? (
          <button
            className={style.remove}
            onClick={() =>
              setSelected(prev => prev.filter(item => item.id !== dishes.id))
            }
          >
            Remove
          </button>
        ) : (
          <button
            className={style.btn}
            onClick={() =>
              setSelected(prev => {
                if (prev.some(item => item.id === dishes.id)) return prev;
                return [...prev, dishes];
              })
            }
          >
            Add
          </button>
        )}
        </div>
      </div>
    )
  }
}

export default DishCard

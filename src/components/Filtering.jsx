import React, { useState } from 'react'
import style from '../css/filtering.module.css'

function Filtering({setDishType, setVegFilter, count}) {

    const [active, setActive] = useState('all')

    const onhandle =(type)=>{
        setDishType(type)
        setActive(type)
    }

    return (
        <div className={style.search}>
            <div>
                <input type='text' placeholder='search dish for your party' />
                <button className={style.searchbtn}>search</button>
            </div>
            <div className={style.type}>
                <button onClick={()=>onhandle("all")}
                 className={active==="all" ? style.selected : style.notselected}>
                    ALL({count("STARTER") + count("MAIN COURSE")+count("DESSERT")+count("SIDE DISH")})
                </button>

                <button onClick={()=>onhandle("STARTER")}
                className={active==="STARTER" ? style.selected : style.notselected}>STARTER({count("STARTER")})</button>

                <button onClick={()=>onhandle("MAIN COURSE")}
                    className={active==="MAIN COURSE" ? style.selected : style.notselected}>MAIN COURSE({count("MAIN COURSE")})</button>

                <button onClick={()=>onhandle("DESSERT")}
                    className={active==="DESSERT" ? style.selected : style.notselected}>DESSERT({count("DESSERT")})</button>

                <button onClick={()=>onhandle("SIDE DISH")}
                    className={active==="SIDE DISH" ? style.selected : style.notselected}>SIDES({count("SIDE DISH")})</button>

                <select onChange={(e)=>setVegFilter(e.target.value)}>
                    <option value="all" >ALL</option>
                    <option value="VEG" >VEG</option>
                    <option value="NON-VEG" >NON-VEG</option>
                </select>
            </div>
        </div>
    )
}

export default Filtering

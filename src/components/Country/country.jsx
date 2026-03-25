import React, { useState } from 'react'
import './Country.css'

function Country({country,handelVisitedCountries,handlevisitedFlag}) {
  const [visited,steVisited]=useState(false)

  const handelVisted=()=>{
    if(visited){
      steVisited(false)
    }else{
      steVisited(true)
    }
    handelVisitedCountries(country)
  }

  return (
    <div className={`country ${visited? 'country-visited':'country not visited'}`}>
      
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name:{country.name.common}</h3>


      <p>Area:{country.area.area} {country.area.area>300000? 'big country':'small country'}</p>

      <button onClick={handelVisted}>{visited ? 'Visited':'Not visited'}</button>
      <button onClick={()=> {handlevisitedFlag(country.flags.flags.png)}}>Add visited Flag</button>




      





     
     
    
    </div>
  )
}

export default Country
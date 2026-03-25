
import React,{use, useState} from 'react'
import Country from '../Country/country'
import './Countries.css'

export const Countries = ({countryPromise}) => {

  const [visitedCountries,steVisitedCountries]=useState([])
  const [visitedFlag,steVistedFlag]=useState([])

  const handelVisitedCountries=(country)=>{
    const newvisitedcountr=[...visitedCountries,country]
    steVisitedCountries(newvisitedcountr)

  }
  const handlevisitedFlag=(flags)=>{
    const nwevisitedFlags=[...visitedFlag,flags]
    steVistedFlag(nwevisitedFlags)
    

  }
  const countriesData=use(countryPromise)
  const countries=countriesData.countries

  return (
    <div >
      <h1>In the country:{countries.length}</h1>
      <h3>Total country visited:{visitedCountries.length}</h3>
      <h3>Total visited Flags:{visitedFlag.length}</h3>
      <ol>
        {
          visitedCountries.map(country=> <li>{country.name.common}</li>)
        }
      </ol>
     <div className='countries'>
       {
        countries.map(country => <Country country={country} handelVisitedCountries={handelVisitedCountries} handlevisitedFlag={handlevisitedFlag}></Country>)
      }
     </div>

    </div>
  )
}

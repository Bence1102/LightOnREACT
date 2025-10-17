import React from 'react'
import "./JatekTer.css"
import Lampa from './Lampa'

export default function JatekTer(props) {
   return (
    <>
    <h1 className="jatekcim">Jateknak a tere</h1>
    <div className="jatekter">
        {
            props.lista.map((adat,index) => {
                    return (
                            <Lampa adat={adat} key={index} katt={props.katt} index={index}/>
                    )
                }
            )
        } 
    </div>

    </>    
  )
}

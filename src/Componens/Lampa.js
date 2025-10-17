import React from 'react'

export default function Lampa(props) {
    return (
    <div className="lampa" onClick={() => props.katt(props.index)}> {props.adat}</div>
  )
}

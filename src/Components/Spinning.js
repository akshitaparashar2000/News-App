import React, { Component } from 'react'
import loading from './loading.gif'

export class Spinning extends Component {
  render() {
    return (
      <div className='text-center'>
     <img src = {loading} alt='loading'></img>   
      </div>
    )
  }
}

export default Spinning

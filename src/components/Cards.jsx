import React from 'react'
import {Bookmark} from  'lucide-react'

const Cards = (props) => {
    console.log(props.company)
  return (
   
    <div className="card">
        
          <div>
        <div className="top">
          <img src={props.logo} alt="" />
          <button>Save <Bookmark size={12}/> </button>
        </div>

        <div className="center">
          <h3>{props.company} <span> 5 Days ago</span> </h3>
          <h2>{props.title}</h2>
          <div className='tag'>
            <h4>{props.jobType}</h4>
            <h4>{props.experience}</h4>
          </div>
        </div>
        </div>

        <div className="bottom">
          <div>
              <h3>{props.salary}</h3>
              <p>{props.location}</p>
          </div>
            <button>Apply</button>
        </div>

      </div>
    
  )
}

export default Cards

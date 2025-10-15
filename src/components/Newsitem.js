// import React, { Component } from 'react'
import React from 'react'
// export class Newsitem extends Component {
const Newsitem=React.memo((props)=>{

// render() {
          let {title,description,imageUrl,newsUrl,author,date,source} = props;

    return (
      <div className='my-3'>
        <div className="card" >
          <div style={{
            display:'flex',
            justifyContent:'flex-end',
            position:'absolute',
            right:'0'
          }}>
<span className=" badge rounded-pill bg-danger" >
    {source}
  </span>
          </div>
          
  <img 
  src={!imageUrl ? "https://image.cnbcfm.com/api/v1/image/108154804-1749068892465-NYSE_Traders-OB-20250604-CC-PRESS-8.jpg?v=1749069908&w=1920&h=1080" : imageUrl} 
  className="card-img-top" 
  alt={title} 
  loading="lazy"
/>

  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{description}</p>
        <p className="card-text"><small className="text-body-secondary">By {!author?"Unknown":author} on {new Date(date).toGMTString()}</small></p>

<div className="badges text-center">
    <a rel="noreferrer" href={newsUrl} target='blank' className="btn btn-sm btn-dark ">Read more</a>
    </div>
  </div>
</div>
      </div>
    )
  })
// }

export default Newsitem

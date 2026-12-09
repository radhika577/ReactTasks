// import React from 'react'

// function PropEx(props) {
//   return (
//     <div>
//       <h1>Welcome To Props</h1>
//       <h3>My First Name is {props.firstName}</h3>
//       <h3>My Last Name is {props.lastName}</h3>
//     </div>
//   )
// }

// export {PropEx}



// export default function ImageComp(props) {
//   return (
//     <div>
//       <img src={props.url} alt={props.alterNative}/>
//     </div>
//   )
// }


// function NumberProp(props) {
//   return (
//     <div>
//       <h1>My Lucky Number is {props.luckNum}</h1>
//     </div>
//   )
// }

// export {NumberProp} 


// function FunctionComp(props) {
//   return (
//     <div>
//       <h1>Display Function</h1>
//       <button onclick={props.showFunction}>click</button>
//     </div>
//   )
// }

// export {FunctionComp}


// function ObjComp(props) {
//   return (
//     <div>
//       <h1>Object Details</h1>
//       {/* <h2>Name:{props.obj.name}</h2>
//       <h2>Age:{props.obj.age}</h2> */}
//       {JSON.stringify(props.obj)}
//     </div>
//   )
// }
// export {ObjComp}


// function ArrayEx(props) {
//   return (
//     <div>
//       <ol>
//       {props.myArr.map((cv)=>{
//         return <li>{cv}</li>
//       })}
//       </ol>
//     </div>
//   )
// }

// export {ArrayEx}
//--------------------------------------------------
// import React, { Component } from 'react'

// export default class PropEx extends Component {
//   render() {
//     return <div>
      
//         <h1>Accessing Props in Class Comp</h1>
//         <p>Name : {this.props.name}</p>
//       </div>
    
//   }
// }


// export default class ImageComp extends Component {
//   render() {
//     return (
//       <div>
//         <img src={this.props.url}/>
//       </div>
//     )
//   }
// }


// export default class NumberComp extends Component {
//   render() {
//     return (
//       <div>
//         <h1>my lucky number is {this.props.number}</h1>
//       </div>
//     )
//   }
// }


// export default class FunctionComp extends Component {
//   render() {
//     return (
//       <div>
//         <h1>Display Function</h1>
//         <button onClick={this.props.showFunction}>click me..</button>
//          {/* <button onClick={this.props.displayFunction}> click me..</button> */}
//       </div> 
//     )
//   }
// }

// export default class ObjComp extends Component {
//   render() {
//     return (
//       <div>
//         {/* <h2>Name:{this.props.myObj.name}</h2>
//         <h2>Age:{this.props.myObj.age}</h2>
//         <h2>Course:{this.props.myObj.course}</h2> */}
//         {JSON.stringify(this.props.myObj)}
//       </div>
//     )
//   }
// }


// export default class ArrayEx extends Component {
//   render() {
//     return (
//       <div>
//         <ul>
//         {this.props.myArr.map((cv)=>{
//           return <li><h1>{cv}</h1></li>
//         })}
//         </ul>
//       </div>
//     )
//   }
// }


//----------------------------------------------
// import React from 'react'
// import './props.css'
// export default function PropEx(movie) {
//   return (
//     <div>
//       <div className="card">
//         <img src={movie.url} alt=""/>
//         <h2>Movie : {movie.name}</h2>
//         <h4>Rating: {movie.rating}/5 ⭐</h4>
//       </div>
//     </div>
//   )
// }



import React from 'react'
import './props.css'
export default function MovieCards(movie) {
  return (
    
      <div className="card">
        <img src={movie.url}/>
        <h1>{movie.id}</h1>
      </div>
    
  )
}


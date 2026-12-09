// import './App.css';
// import FirstComp from './MyComponents/FirstComp';

// function App() {
//   return (
//     <>
//     <FirstComp/>
//     </>
//   );
// }

// export default App;

//-----------------------------------------------------
// import React, { Component } from 'react'
// import PropEx, { FunctionComp, ObjComp } from './MyComponents/PropEx'
// import ImageComp from './MyComponents/PropEx'
// import NumberProp from './MyComponents/PropEx'
// import { ArrayEx } from './MyComponents/PropEx'
// // let myObj={
// //   name:"Hero",
// //   age:21
// // }

// // let nuts=["groundnuts","pista","walnuts","almonds"]
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         {/* <PropEx firstName="Hero" lastName="Zero"/> */}
//         {/* <ImageComp url="https://plus.unsplash.com/premium_photo-1793700715836-8b8bccfb2cf7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alterNative="Scene"/> */}
//         {/* <NumberProp luckNum={7}/> */}
//         {/* <FunctionComp showFunction={
//           ()=>{alert("I am a Function")
//         }}/> */}

//        {/* <ObjComp obj={{name:"Hero", age:22}}/>  */}

//       {/* <ArrayEx myArr={nuts}/> */}
//       </div>
//     )
//   }
// }
//-------------------------------------------------

// import React, { Component } from 'react'
// import PropEx from './MyComponents/PropEx'

// export default class App extends Component {
//   render() {
//     return (
//       <div style={{display:"flex"}}>
//         {/* <PropEx name="Hero"/> */}
//         <PropEx url='assets\bahubali.jpg' name="Bahubali" rating={4.5}/>

//         <PropEx url='assets\hinanna.jpg' name="Hi Nanna" rating={4.8}/>

//         <PropEx url='assets\mrperfect.jpg' name="Mr.Perfect" rating={4.6}/>
//       </div>
//     )
//   }
// }



// import React, { Component } from 'react'
// import PropEx from './MyComponents/PropEx'
// let movies=[{url:"assets/bahubali.jpg",name:"Bahubali",rating:4.5},
//   {url:"assets/hinanna.jpg",name:"Hi Nanna",rating:4.8},
//   {url:"assets/mrperfect.jpg",name:"Mr.Perfect",rating:4.4},
//   {url:"assets/jersey.jpg",name:"Jersy",rating:4.4},
//   {url:"assets/kalki.jpg",name:"Kalki 2898AD",rating:4.4}
// ]

// export default class App extends Component {
//   render() {
//     return (
//       // <div style={{display:"flex"}}>
//       //   {/* <PropEx name="Hero"/> */}
//       //   <PropEx url={movies[0].url}
//       //   name={movies[0].name}
//       //   rating={movies[0].rating}/>

//       //   <PropEx url={movies[1].url}
//       //   name={movies[1].name}
//       //   rating={movies[1].rating}/>

//       //   <PropEx url={movies[2].url}
//       //   name={movies[2].name}
//       //   rating={movies[2].rating}/>
//       // </div>
//       // <div>
//       //   {movies.map((cv)=>{
//       //     return <PropEx url={cv.url} name={cv.name} rating={cv.rating}/>
//       //   })}
//       // </div>
//     )
//   }
// }
//-------------------------------------------------
// import React, { Component } from 'react'
// import ImageComp from './MyComponents/PropEx'
// import NumberComp from './MyComponents/PropEx'
// import FunctionComp from './MyComponents/PropEx'
// import ObjComp from './MyComponents/PropEx'
// import ArrayEx from './MyComponents/PropEx'
// // let showFunction=()=>{
// //   alert("I am a Function")
// // }

// // let obj={
// //   name:"Krishna",
// //   age:22,
// //   course:"FSD"
// // }

// let fruits=["Apple","Banana","Cherry","Mango"]
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         {/* <ImageComp url="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp3vVkyDT_vQ78GFqTFimQf7Nw7J9fAUHAmP9D6zSOtQ&s=10"/> */}

//       {/* <NumberComp number={7}/>   */}

//       {/* <FunctionComp showFunction={()=>{
//         alert("Im a Function")
//       }}/> */}

//       {/* <FunctionComp displayFunction={showFunction}/> */}


//      {/* <ObjComp myObj={{name:"Krishna",age:22,course:"FSD"}}/>  */}


//     {/* <ArrayEx myArr={["Rose","Lilly","Lotus","Jasmine"]}/> */}
//       </div>
//     )
//   }
// }
//------------------------------------------------


import React, { Component } from 'react'
import MovieCards from './MyComponents/PropEx'
import './App.css'

export default class App extends Component {
  render() {
    return (
      <div className="movie-container">
       <MovieCards url="assets\interstellar.jpg" id={1}/> 

       <MovieCards url="assets\inception.jpg" id={2}/> 

       <MovieCards url="assets\avengers.jpg" id={3}/> 

       <MovieCards url="assets\spiderman.jpg" id={4}/> 

       <MovieCards url="assets\dune.jpg" id={5}/> 

       <MovieCards url="assets\rrr.jpg" id={6}/> 

       <MovieCards url="assets\kalki.jpg" id={7}/> 

       <MovieCards url="assets\pushpa.jpg" id={8}/> 

       <MovieCards url="assets\jawan.jpg" id={9}/> 

       <MovieCards url="assets\jersey.jpg" id={10}/> 
      </div>
    )
  }
}

//-------------------------------------------------------------
// import React from 'react'
// import StateEx from './MyComponents/StateEx'

// export default function App() {
//   return (
//     <div>
//       <StateEx/>

//     </div>
//   )
// }
//----------------------------------------------
// import React from 'react'
// import MyUseStateEx from './MyHooks/MyUseStateEx'

// export default function App() {
//   return (
//     <div>
      
//     <MyUseStateEx/>
//     </div>
//   )
// }
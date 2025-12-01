// import React, { lazy, Suspense, useState } from 'react'
// // import Practice from './practice'
// // import Form from './Form'
// // import ColorBox from './ColorBox'
// // const User = lazy(()=>import('./User'))
// import UseReducer from './UseReducers';

// function App() {
//   // const [load, setLoad] = useState(false)
//   return (
//     <div>

//       {/* 
//       <h1>Lazy Loading</h1>
//       <button onClick={()=>setLoad(true)}>Load User</button>
//       {
//         load? <Suspense fallback ={<h3>Loading...</h3>}><User/></Suspense>:null
//       } */}




//       {/* <Practice/> */}
//       {/* <Form/> */}
//       {/* <UseReducer /> */}
//       {/* <ColorBox /> */}




//     </div>
//   )
// }

// export default App






import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Register from './Form2';
import Login from './Login';
import Home from "./Home";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Register />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/home",
    element: <Home />
  },
]);

function App() {
  return (
    <RouterProvider router={routes} />
  );
}

export default App;
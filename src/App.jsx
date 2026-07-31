import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './app/home/Home'
import Layout from './components/Layout'
import About from './app/About/About'
import Contact from './app/Contact/Contact'
import Services from './app/Services/Services'




const App = () => {

  

    const router =createBrowserRouter([



      {
        path:"/",
        element:<Layout/>,
        children:[
          {

            path:"/",
            element:<Home/>

          },
          {

            path:"/about",
            element:<About/>

          },
       
          {

            path:"/contact",
            element:<Contact/>

          },
       
          {

            path:"/services",
            element:<Services/>

          },
       
        ]
      }

    ])
  


  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App

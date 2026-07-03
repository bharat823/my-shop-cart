import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Store from './pages/Store'
import {createBrowserRouter, Router, RouterProvider}from 'react-router-dom'
import Layout from './pages/Layout'
import NotFound from './pages/About'  
import DynamicPage from './pages/DynamicPage'
export default function App() {
  const routers=createBrowserRouter([

    {
      path:"/",
      element:<Layout/>,
      children: [

         {
      path: "/",
      element:<Home/>
    },
    {
      path:"/About",
      element:<About/>
    },
    {
      path:"/store",
      element:<Store/>
    },
    {
      path:"/Contact",
      element:<Contact/>

    },
    {
       ptha:"*",
       element:<NotFound/>
    },
    {
       path: "/product/:id",
       element: <DynamicPage />
    },  

      ]
    }
   
  ])
  

  return (
    <>
     <RouterProvider router={routers}/>
    </>
  )
}

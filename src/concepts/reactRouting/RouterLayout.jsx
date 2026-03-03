import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import MainPage from './components/MainPage'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import PrivateRouting from './pages/privaterouting/PrivateRouting'

const RouterLayout = () => {
  const routes=createBrowserRouter([
    {
      path:"/",
      element:<MainPage/>,
      children:[
        {
          path:"/Home",
          element:<Home/>
        },
        {
          path:"/About",
          element:<About/>
        },
        {
          path:"/Projects",
          element:<Projects/>
        },
        {
          path:"/Contact",
          element:<Contact/>
        },
        {
          path:"/login",
          element:<Login/>
        },
        {
          path:"/dashboard",
          element:<PrivateRouting>
            <Dashboard/>
          </PrivateRouting>
        }
      ]
    }
  ])
  return (
    <RouterProvider router={routes}/>
  )
}

export default RouterLayout
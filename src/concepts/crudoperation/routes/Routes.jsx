import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Home from "../pages/Home";
import About from "../pages/About";
import Login from "../pages/Login";
import Contact from "../pages/Contact";
import Help from "../pages/Help";
import Register from "../pages/Register";


export const routes=createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
            {
                path:"/home",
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
                path:"/help",
                element:<Help/>
            },
            
        ]
    },
    {
        path:"/login",
        element:<Login/>
    },
    {
                path:"/register",
                element:<Register/>
            }
])
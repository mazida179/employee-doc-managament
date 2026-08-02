import React from "react";
import { type RouteObject } from "react-router-dom";
import App from "../App";
import LandingPage from "../components/pages/LandingPage";

const Login = React.lazy(() => import("../components/pages/Login"))
const About = React.lazy(() => import("../components/pages/About"));

export const publicRoutes:RouteObject[] = [
    {
        path:'/',
        element:<App/>,
        children:[
            {index:true, element:<LandingPage />},
            {path:'about', element:<About />},
            {path:'login', element:<Login />}
        ]
    },
    {path:'/unauthorized', element:<h2>You are not authorized to see this page</h2>},
    {path:'*', element:<h2>Page Not Found</h2>}
  
]


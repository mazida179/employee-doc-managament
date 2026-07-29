import React from "react";
import { type RouteObject } from "react-router-dom";
import App from "../App";
import LandingPage from "../components/pages/LandingPage";
import About from "../components/pages/About";

const LazyAbout = React.lazy(() => import("../components/pages/About"));

export const publicRoutes:RouteObject[] = [
    {
        path:'/',
        element:<App/>,
        children:[
            {index:true, element:<LandingPage />},
            {path:'about', element:<LazyAbout />}
        ]
    },
    {path:'*', element:<h2>Page Not Found</h2>}
  
]
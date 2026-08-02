import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { hrRoutes } from './routes/hr.routes.tsx'
import { empRoutes } from './routes/employee.routes.tsx'
import { publicRoutes } from './routes/public.routes.tsx'

const routes = createBrowserRouter([
  ...publicRoutes,
  ...hrRoutes,
  ...empRoutes
])

console.log('Routes', routes.routes)

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={routes} />
)

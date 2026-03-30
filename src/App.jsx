import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout'
import Home from './pages/Home'
import Store from './pages/Store'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import DynamicPage from './pages/DynamicPage'

const App = () => {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/store/:slug?",
          element: <Store />
        },
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path: "*",
          element: <NotFound />
        },
        {
          path:"overview/:id",
          element:<DynamicPage/>
        }
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={routers} />
    </div>
  )
}

export default App

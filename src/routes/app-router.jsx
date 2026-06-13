import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Home from '../pages/home'
import Admin from '../pages/admin'

const AppRouter = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/admin",
        element: <Admin />,
    },
])

export { AppRouter }
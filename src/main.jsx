import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RegisterWindow } from './pages/RegisterPage.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePageComp from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { LoginWindow } from './pages/LoginPage.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import ChatPanel from './pages/ChatPanel.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'

const router = createBrowserRouter([
  {
    path:"/",
    element: <HomePageComp/>,
    errorElement: <NotFoundPage/>
  }, 
  {
      path: '/register',
      element: <RegisterWindow />,
  },
  {
    path: '/login',
    element: <LoginWindow />
  },
  {
    path: "/chatPanel",
    element: (
         <ProtectedRoute>
            <ChatPanel/>
         </ProtectedRoute>
    )
  }

]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)

import { createBrowserRouter } from 'react-router'
import MainLayout from './layouts/MainLayout.jsx'
import About from './pages/About.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import Services from './pages/Services.jsx'
import Work from './pages/Work.jsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        errorElement: <NotFound />,
        children: [
          { index: true, element: <Home /> },
          { path: 'services', element: <Services /> },
          { path: 'services/:slug', element: <ServiceDetail /> },
          { path: 'work', element: <Work /> },
          { path: 'work/:slug', element: <ProjectDetail /> },
          { path: 'about', element: <About /> },
          { path: 'blog', element: <Blog /> },
          { path: 'blog/:slug', element: <BlogPost /> },
          { path: 'contact', element: <Contact /> },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
])

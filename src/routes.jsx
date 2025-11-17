import App from './App'
import About from './pages/About'
import Home from './pages/Home'
import PhotoBrowser from './pages/PhotoBrowser'

const routes =[
    {
        path: "/",
        element: <App />,
        errorElement: null,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "/browse",
                element: <PhotoBrowser />
            },
            {
                path: "/about",
                element: <About />
            }
        ]
    }
]
export default routes
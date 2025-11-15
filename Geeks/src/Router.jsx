import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home.jsx';

const myRouter = createBrowserRouter([
    {
        path: "/", 
        element: <Layout />,
        children: [
            {
                path: "",
                element: <Home />,
            }
        ],
    },
]);

export default myRouter;

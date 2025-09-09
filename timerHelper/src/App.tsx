
import './App.css'

import {createBrowserRouter, RouterProvider} from "react-router-dom";
import {Timers} from "./pages/Timers.tsx";
import {Setting} from "./pages/Setting.tsx";
import {Home} from "./pages/Home.tsx";

import {Layout} from "./components/layout/Layout.tsx";
import {ThemeProvider} from "./theme/ThemeContext.tsx";


const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            {
                index: true,
                element: <Home/>
            },
            {
                path: "/timers",
                element: <Timers/>,
            },
            {
                path: "/setting",
                element: <Setting/>,
            },
        ]
    }],
)

function App() {

  return (
      <ThemeProvider>
          <RouterProvider router={router} />
      </ThemeProvider>
  )
}

export default App

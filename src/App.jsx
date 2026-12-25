import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import PolicyPage from './pages/PolicyPage'
import NotFound from './pages/NotFound'
import RootLayout from './routes/RootLayout'
import { createBrowserRouter, RouterProvider } from 'react-router'
import OurBlocks from './pages/OurBlocks'

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      {
        path: "returns-policy",
        element: (
          <PolicyPage
            title="Returns Policy"
            summary="Return eligibility, time limits, item condition requirements, and the return process are still to be confirmed."
          />
        ),
      },
      {
        path: "refund-policy",
        element: (
          <PolicyPage
            title="Refund Policy"
            summary="Refund eligibility, processing times, and the refund method are still to be confirmed."
          />
        ),
      },
      {
        path: "privacy-policy",
        element: (
          <PolicyPage
            title="Privacy Policy"
            summary="Details about information collected, how it is used, how long it is kept, and applicable privacy choices are still to be added."
          />
        ),
      },
      {
        path: "terms-and-conditions",
        element: (
          <PolicyPage
            title="Terms & Conditions"
            summary="Terms covering orders, payment, delivery, cancellations, and other conditions are still to be confirmed."
          />
        ),
      },
      // We only have few products on ground, when we have more product, we will have a products seperate page
      // { path: "ourblocks", element: <OurBlocks /> },
      { path: "*", element: <NotFound /> },
    ],
  },
],
  {
    basename: "/primestone_blocks",
  }
);

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App

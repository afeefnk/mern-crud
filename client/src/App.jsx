import { Toaster } from "react-hot-toast";
import AddUser from "./adduser/AddUser";
import "./App.css";
import User from "./getuser/User";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import UpdateUser from "./updateuser/UpdateUser";

function App() {
  const route = createBrowserRouter([
    {
      path: "/",
      element: <User />,
    },
    {
      path: "/add-user",
      element: <AddUser />,
    },
    {
      path: "/update-user/:id",
      element: <UpdateUser />,
    },
  ]);

  return (
    <>
      <Toaster position="top-center" />
      <RouterProvider router={route}></RouterProvider>
    </>
  );
}

export default App;

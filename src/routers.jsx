import { createBrowserRouter } from "react-router";
import App from "./App";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import RecipesList from "./pages/RecipesList";
import RecipeDetails from "./pages/RecipeDetails";
import CatogriesRecipe from "./pages/Catogries";
import Catogries from "./pages/Catogries";
import CategoryRecipes from "./pages/CategoryRecipes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        index: "home",
        element: <Home />,
      },
      {
        path: "recipes",
        element: <RecipesList></RecipesList>,
      },
      {
        path: "recipes/:id",
        element: <RecipeDetails></RecipeDetails>,
      },
      {
        path: "catogries",
        element: <Catogries></Catogries>,
        children: [
          {
            path: ":categoryId",
            element: <CategoryRecipes />,
          },
        ],
      },
    ],
  },
]);

export default router;

import { useLocation } from "react-router-dom";
import useFetch from "../../hooks/use-fetch";
import useWindowResize from "../../hooks/use-window-resize";

function RecipeList() {
    const location = useLocation();
    console.log(location);

    const { data, loading, error } = useFetch("https://dummyjson.com/recipes");
    const windowSize = useWindowResize();
    if (loading) return <h1>Fetching recipes! Please wait...</h1>
    // console.log("resultFromUseFetchCustomHook", resultFromUseFetchCustomHook);
    return (
        <div>
            <h1>Recipe List Page</h1>
            <h1>Current window width is {windowSize.width} and current window height is {windowSize.height}</h1>
            <ul>
                {
                    data?.recipes?.length >0 ? (
                        data?.recipes.map(recipeItem=><div>
                            <img src={recipeItem.image} alt="" />
                            <label>{recipeItem.name}</label>
                        </div>)
                    ) : (null)
                }
            </ul>
        </div>
    )
}

export default RecipeList;
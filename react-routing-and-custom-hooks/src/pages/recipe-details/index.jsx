import { useParams } from "react-router-dom";

function RecipeDetailsPage(){
    const param = useParams();
    console.log(param);
    const {id} = param
    return <div>
        <h1>Recipe Details Page of recipe item {id}</h1>
    </div>
}

export default RecipeDetailsPage;
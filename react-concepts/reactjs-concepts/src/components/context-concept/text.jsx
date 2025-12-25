import { useContext } from "react"
import { GlobalContext } from "../../context"

function ContextTextComponent(){
    const getStateFromGlobalContext = useContext(GlobalContext);
    const {theme} = useContext(GlobalContext);
    console.log(getStateFromGlobalContext);
    return <h1 style={{fontSize: theme=='light'? '50px' :'100px'}}>Debraj Deb</h1>
}

export default ContextTextComponent
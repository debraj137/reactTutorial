import { useEffect, useState } from "react";
import ProductItem from "./components/product-item"
import "./style.css"

function ProductList(props){
    // const flag = false;
    const initialState = false;
    const [flag, setFlag] = useState(initialState);
    function handleToggleText(){
        setFlag(!flag)
    }

    useEffect(()=>{
        console.log('run only once at page load')
    },[]) //run only once at page load if dependency array is empty
    console.log(props)
    const {name, city,dummyProductData} = props
    return (
        <div>
            <h3 className="title">ECommerce Project</h3>
            <button onClick={handleToggleText}>Toggle Text</button>
            {/* <ProductItem/> */}
            {flag ?  <h4>{name} lives in {city}</h4> : <h4>Hello World</h4>}
           
            <ul>
                {
                    dummyProductData.map((item, index)=>(
                        // <li key={index}>
                        //     {item}
                        // </li>
                        <ProductItem singleProductItem = {item} key={index}/>
                    ))
                }
            </ul>
        </div>
    )
}

export default ProductList
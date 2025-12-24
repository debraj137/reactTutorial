import { useEffect, useState } from "react";
import ProductItem from "./components/product-item"
import "./style.css"

function ProductList(props) {
    // const flag = false;
    const initialState = false;
    const [flag, setFlag] = useState(initialState);
    const [count, setCount] = useState(0);
    const [changeStyle, setChangeStyle] = useState(false);
    function handleToggleText() {
        setFlag(!flag)
    }

    function handleIncreaseCount() {
        setCount(count + 1)
    }

    useEffect(() => {
        console.log('run only once at page load');
        return ()=>{
            console.log('component get destroyed')
        }
    }, []) //run only once at page load if dependency array is empty

    useEffect(() => {
        console.log('count changes')
        if (count == 10) setChangeStyle(true)
    }, [count])
    console.log('changeStyle', changeStyle)
    console.log(props)
    const { name, city, dummyProductData } = props
    return (
        <div>
            <h3 className="title">ECommerce Project</h3>
            <button onClick={handleToggleText}>Toggle Text</button>
            {/* <ProductItem/> */}
            {flag ? <h4>{name} lives in {city}</h4> : <h4>Hello World</h4>}
            <div>
                <p>Count is {count}</p>
                <button onClick={handleIncreaseCount} style={{ backgroundColor: changeStyle ? 'black' : 'white', color: changeStyle ? 'white' : 'black' }}>Increase Count</button>
            </div>
            <ul>
                {
                    dummyProductData.map((item, index) => (
                        // <li key={index}>
                        //     {item}
                        // </li>
                        <ProductItem singleProductItem={item} key={index} />
                    ))
                }
            </ul>
        </div>
    )
}

export default ProductList
import ProductItem from "./components/product-item"
import "./style.css"

function ProductList(props){
    console.log(props)
    const {name, city,dummyProductData} = props
    return (
        <div>
            <h3 className="title">ECommerce Project</h3>
            {/* <ProductItem/> */}
            <h4>{name} lives in {city}</h4>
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
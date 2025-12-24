function ButtonComponent(){
    return <button>Click</button>
}

function ProductItem(props){
    console.log(props)
    return (
        <div >
            <p key={props.key}>{props.singleProductItem}</p>
            <ButtonComponent/>
        </div>
    )
}

export default ProductItem
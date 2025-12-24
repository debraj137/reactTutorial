import styles from './product-item.module.css'
function ButtonComponent(){
    return <button className={styles.buttonStyle}>Click</button>
}

function ProductItem(props){
    console.log(props)
    return (
        <div style={{padding:'20px', border: '1px solid black', marginBlock: '10px'}}>
            <p key={props.key} className={styles.productTitle}>{props.singleProductItem}</p>
            <ButtonComponent/>
        </div>
    )
}

export default ProductItem
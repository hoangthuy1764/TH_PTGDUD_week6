import { Link } from "react-router-dom"

export default function Products(){
    const productList = [
        {id:1, name:'Samsung'},
        {id:2, name:'Iphone'},
        {id:3, name:'Nokia'}
    ]
    return(
        <div>
            <h2>Danh sach san pham</h2>
            <ul>
                {productList.map((item)=>
                    <li key={item.id}>
                        <Link to={`/products/${item.name}`}>{item.name}</Link>
                    </li>
                )}
            </ul>
        </div>
    )
}
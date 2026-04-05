import { useNavigate, useParams } from "react-router-dom";

export default function ProductDetail() {
    // const { id } = useParams(); 

    // return (
    //     <div>
    //         <h2>Chi tiết sản phẩm</h2>
    //         <p>Product Name/ID: {id}</p>
    //     </div>
    // );
    const { id } = useParams();
    const navigate = useNavigate();

    const handleBuy = () => {
        navigate("/checkout");
    };

    return (
        <div>
        <h2>Chi tiết sản phẩm</h2>
        <p>Product ID: {id}</p>

        <button onClick={handleBuy}>Mua hàng</button>
    </div>
  );
}
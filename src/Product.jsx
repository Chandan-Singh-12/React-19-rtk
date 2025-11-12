
import "./Product.css";
import { useDispatch, useSelector } from "react-redux";
import { addItem ,removeItem } from "./redux/slice";
import { useEffect } from "react";
import {fetchProducts} from './redux/productSlice';

function Product() {

    const dispatch = useDispatch();
    useEffect(()=>{
      dispatch(fetchProducts())
    },[])
    const productSelector=useSelector((state)=>state.products.items)

    const cardSelector=useSelector((state)=>state.card.items);
    console.log(cardSelector);
  return (
    <div className="grid">
      {
        productSelector.length && productSelector.map((item)=>{
          return(
            <div className="card" key={item.id}>
              <img src={item.thumbnail} />
              <div className="content">
                <div className="title">{item.title}</div>
                <div className="brand">{item.brand}</div>
                <div className="price">{item.price}</div>
                <div className="rating">{item.rating}</div>

                {
                  cardSelector.find(cartItem=> cartItem.id===item.id)?
                  <button onClick={()=>dispatch(removeItem(item))}  className="btn btn-disable">Remove from Card</button>
                  : <button  onClick={()=>dispatch(addItem(item))} className="btn">Add To Card</button>
                }
                

              </div>
            </div>
          )
        })
      }
     
    </div>
  );
}

export default Product;

import './CardList.css'
import { useNavigate } from 'react-router-dom';
import { useEffect, useState  } from 'react'
import { removeItem  , clearItem} from './redux/slice'
import { useDispatch, useSelector } from 'react-redux'
export function CardList() {
    const cardSelector = useSelector((state) => state.card.items);
    console.log(cardSelector);
    const navigate=useNavigate();

    const [cardItems, setCardItems] = useState(cardSelector);
    useEffect(()=>{
        setCardItems(cardSelector)
    },[cardSelector])
    const dispatch=useDispatch();
    const manageQuantity = (id, q) => {
        let quantity=parseInt(q)>1?parseInt(q):1;
        const cardTempItems = cardSelector.map((item) => {
            return item.id == id ? { ...item, quantity } : item;
        });
        setCardItems(cardTempItems);
    }

    const handleplaceOrder=()=>{
        localStorage.clear();
        dispatch(clearItem());
        alert("Your Order Placed Successfully");
        navigate("/")

    }
    return (
        <div>
            <div className="card-container">
                <div className="card-header">
                    <h2>Your Card Item</h2>
                    <span> {cardItems.length}items</span>

                </div>
                {
                    cardItems.length > 0 ? cardItems.map((item) => (
                        <div className="card-item" key={item.id}>
                            <div className="item-info">
                                <img src={item.thumbnail} alt="" />
                                <div className="item-detail">
                                    <h3>{item.title}</h3>
                                    {/* <p>Price: ${item.price}</p> */}
                                    <p>{item.brand}</p>
                                </div>
                                <div className="item-action">
                                   <div style={{display:'flex  '}}>
                                    <input value={item.quantity ? item.quantity : 1}  onChange={(e)=>manageQuantity(item.id,e.target.value)} style={{margin:'15px'}} type="number" placeholder='enter the quantity' />
                                    <div>
                                         <span className='price'>${(item.quantity ? item.price * item.quantity : item.price).toFixed(2)}</span>
                                    <button onClick={()=>dispatch(removeItem(item))} className='btn'>Remove Item</button>
                                    </div>
                                   </div>
                                </div>
                            </div>

                        </div>
                    ))
                        : null
                }

                <div className='card-footer'>
                    Total :${(cardItems.reduce((total, item) => item.quantity ? total + item.price*item.quantity:total + item.price ,  0)).toFixed(2)}
                </div>
                 <button onClick={handleplaceOrder} className='btn'>Place Order</button>
            </div>
           
        </div>
    )
}
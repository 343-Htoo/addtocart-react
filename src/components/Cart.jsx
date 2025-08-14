import React from 'react'
import { useCart } from 'react-use-cart'

const Cart = () => {
    const { 
        isEmpty, 
        totalUniqueItems,
        cartTotal,
        items, 
        emptyCart, 
        updateItemQuantity, 
        removeItem
    } = useCart();

    if(isEmpty) return <h1 className='text-center'>Your cart is empty</h1>
  return (
    <div>
        <div className='container my-4 shadow rounded'>
             <h3 className='text-info '>Total  Cart: {totalUniqueItems} </h3>
             <h4 className='text-success'>Total amount : ${cartTotal}</h4>
              <button className='btn btn-danger mb-3' onClick={ () => emptyCart()}>Cart Clear</button>

        </div>
        <div className="container">
            <div className="row">
                {
                items?.map ((item , index) => (
                    <div className="col-8 col-md-6" key={index}>
                        <div className="card mb-3">
                            <div className="card-body">
                                <h5 className="card-title">{item.fruit_name}</h5>
                                <p className="card-text">Price: ${item.price}</p>
                                <p className="card-text">Quantity: {item.quantity}</p>
                            </div>
                            <div className="card-folder mb-3 ">
                                 <button className='btn btn-danger ms-3'
                             onClick={ () => updateItemQuantity(item.id , item.quantity - 1)}>-</button>
                            <button className='btn btn-success ms-3'
                              onClick={ () => updateItemQuantity(item.id , item.quantity + 1)}>+</button>

                              <button className='btn btn-danger ms-3' onClick={ () => removeItem(item.id)}>Remove Item</button>
                            </div>
                        </div>
                       
                            
                        
                    </div>
                    
                ))
                }
            </div>
        </div>
       
    </div>
  )
}

export default Cart
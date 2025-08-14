import React from 'react'
import Itemcart from './Itemcart'
import data from '../data/data'
const Home = () => {
   let product = data.productData;
  return (
    <div>
        <h4 className='text-info'>Home</h4>
        <section className='container py-4'>
            <div className="row  justify-content-center">

               <Itemcart products = {product}/>
            </div>
        </section>
    </div>
  )
}

export default Home
import React,{ use, useState } from 'react';
import States from './States'
import OrderCard from './cards/Ordercard';

const OrderContainer = ({ orderPromise }) => {
    const orders = use(orderPromise)
    //console.log(orders);

    const [cookingItems, setCookingitems] = useState([]);

     const handleOrder=(order)=>{
        console.log(order)
    };

    return (
        <div>
             <States order={orders.length}></States>

             <section className='w-11\12 mx-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-5'>
                <div className='lg:col-span-7'>
                    <h2 className='font-bold text-4xl'>Current Orders</h2>
                    <div className='space-y-5'>
                        {
                            orders.map((order)=> <OrderCard handleOrder={handleOrder} key={order.id} order={order}></OrderCard>)
                        }
                    </div>
                </div>

                <div className='lg:col-span-5 space-y-5'>
                    <h2 className='font-bold text-4xl'>Cooking Now</h2>
                    <div className=''></div>
                    <h2 className='font-bold text-4xl'>Order Ready</h2>
                    <div className=''></div>
                </div>

             </section>

        </div>
    );
};

export default OrderContainer;
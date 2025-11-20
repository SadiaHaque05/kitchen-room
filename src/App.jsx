import './App.css'
import NavBar from './components/NavBar'
import Heading from './components/Heading'
import OrderContainer from './components/OrderContainer';
import { Suspense } from 'react';

const loadOrders = () => fetch('/orders.json').then((res)=>res.json());

function App() {
  const orderPromise = loadOrders();
  return (
    <>
    <header className='w-11/12 mx-auto py-3'>
      <NavBar></NavBar>
    </header>

    <section>
      <Heading>Kitchen Room</Heading>
    </section>

    <section>
      <Suspense fallback={'Loading...'}>
        <OrderContainer orderPromise={orderPromise}></OrderContainer>
      </Suspense>
    </section>

      
    </>
  )
}

export default App

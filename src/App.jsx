import { useState } from 'react';
import Onboarding from './components/Onboarding.jsx';
import Home from './components/Home.jsx';
import Detail from './components/Detail.jsx';
import Order from './components/Order.jsx';
import Delivery from './components/Delivery.jsx';

const SCREENS = {
  ONBOARDING: 'onboarding',
  HOME: 'home',
  DETAIL: 'detail',
  ORDER: 'order',
  DELIVERY: 'delivery',
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.ONBOARDING);
  const [selectedCoffee, setSelectedCoffee] = useState(null);
  const [pendingOrder, setPendingOrder] = useState(null); // { coffee, size, price }
  const [placedOrder, setPlacedOrder] = useState(null); // pendingOrder + qty + total
  const [bagCount, setBagCount] = useState(0);

  function handleSelectCoffee(coffee) {
    setSelectedCoffee(coffee);
    setScreen(SCREENS.DETAIL);
  }

  function handleAddToBag() {
    setBagCount((c) => c + 1);
  }

  function handleBuyNow(order) {
    setPendingOrder(order);
    setScreen(SCREENS.ORDER);
  }

  function handlePlaceOrder(order) {
    setPlacedOrder(order);
    setScreen(SCREENS.DELIVERY);
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-neutral-200 sm:py-8">
      <div className="device-frame relative w-full h-screen sm:h-[844px] sm:w-[390px] sm:rounded-[2.5rem] overflow-hidden bg-white">
        {screen === SCREENS.ONBOARDING && (
          <Onboarding
            key="onboarding"
            onGetStarted={() => setScreen(SCREENS.HOME)}
          />
        )}

        {screen === SCREENS.HOME && (
          <Home
            key="home"
            onSelectCoffee={handleSelectCoffee}
            onAddToBag={handleAddToBag}
            bagCount={bagCount}
          />
        )}

        {screen === SCREENS.DETAIL && selectedCoffee && (
          <Detail
            key="detail"
            coffee={selectedCoffee}
            onBack={() => setScreen(SCREENS.HOME)}
            onBuyNow={handleBuyNow}
          />
        )}

        {screen === SCREENS.ORDER && pendingOrder && (
          <Order
            key="order"
            order={pendingOrder}
            onBack={() => setScreen(SCREENS.DETAIL)}
            onPlaceOrder={handlePlaceOrder}
          />
        )}

        {screen === SCREENS.DELIVERY && placedOrder && (
          <Delivery
            key="delivery"
            order={placedOrder}
            onBack={() => setScreen(SCREENS.HOME)}
          />
        )}
      </div>
    </div>
  );
}

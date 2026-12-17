
import React from 'react';
import { useSelector } from 'react-redux';

export default function Cart() {

  const cart = useSelector((state) => state.cart.cartItems);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      <h1 className="text-3xl font-bold mb-8">
        My Shopping Cart
      </h1>

      {cart && cart.length > 0 ? (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {cart.map((ele) => (

            <div
              key={ele.id}
              className="flex items-center gap-6 border p-5 rounded-xl shadow-sm"
            >

              <img
                src={ele.image}
                alt={ele.name}
                className="w-28 h-28 object-contain"
              />

              <div>
                <h2 className="text-xl font-semibold">
                  {ele.name}
                </h2>

                <p className="text-blue-600 font-bold mt-2">
                  Rs. {ele.priceCents / 100}
                </p>

                <p className="text-slate-500 mt-2">
                  Quantity: {ele.quantity ?? 1}
                </p>
              </div>

            </div>

          ))}

        </div>

      ) : (

        <div className="text-center py-20 bg-slate-50 rounded-xl">
          <h2 className="text-2xl font-bold text-slate-700">
            Your Cart is Empty!
          </h2>

          <p className="text-slate-500 mt-3">
            Start shopping and add your favorite products.
          </p>
        </div>

      )}

    </div>
  );
}

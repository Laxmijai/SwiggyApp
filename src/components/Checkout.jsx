

import { useSelector } from 'react-redux';

export default function Checkout() {
    const items = useSelector(state => state.cartslice.items);

    // Calculate the subtotal
    const subtotal = items.reduce((total, item) => total +(item.price/100) * item.quantity, 0);

    return (
        <div className="flex justify-center p-8 bg-gray-100 min-h-screen">
            <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
                <h1 className="text-3xl font-bold mb-6 text-gray-800 border-b-2 pb-4">
                    Your Order Summary
                </h1>

                {items.length === 0 ? (
                    <div className="text-center text-gray-500 text-xl py-10">
                        Your cart is empty. Add some delicious food!
                    </div>
                ) : (
                    <>
                        <div className="space-y-4">
                            {items.map(item => (
                                <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg shadow-sm">
                                    <div className="flex-1">
                                        <div className="text-lg font-semibold text-gray-700">{item.name}</div>
                                        <div className="text-sm text-gray-500">Quantity: {item.quantity}</div>
                                    </div>
                                    <div className="text-lg font-bold text-gray-800">
                                        ₹{((item.price/100) * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-4 border-t-2">
                            <div className="flex justify-between items-center text-xl font-bold text-gray-800">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
                                <span>Taxes & Fees</span>
                                <span>(Calculated at checkout)</span>
                            </div>
                            <button className="w-full mt-6 bg-orange-500 text-white py-3 rounded-lg text-lg font-bold hover:bg-orange-600 transition-colors">
                                Proceed to Pay
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
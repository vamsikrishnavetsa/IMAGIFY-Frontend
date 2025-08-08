import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { plans } from '../assets/assets';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const BuyCredit = () => {
  const { token, backendUrl } = useContext(AppContext);
  const navigate = useNavigate();

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const buyCredits = async (plan) => {
    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      toast.error('Failed to load Razorpay SDK');
      return;
    }

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/buy-razorpay`,
        { amount: plan.price },
        { headers: { token } }
      );

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: 'INR',
        name: 'Imagify AI',
        description: `Buy ${plan.credits} credits`,
        image: '/logo_icon.svg',
        order_id: data.order_id,
        handler: function (response) {
          const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = response;
          navigate(
            `/verify?razorpay_payment_id=${razorpay_payment_id}&razorpay_order_id=${razorpay_order_id}&razorpay_signature=${razorpay_signature}`
          );
        },
        theme: { color: '#3399cc' },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      toast.error('Payment failed');
    }
  };

  return (
    <div className='min-h-screen pt-32'>
      <h1 className="text-4xl font-bold text-center mb-10 text-primary">Buy Credits</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <div key={plan.id} className="bg-white shadow-lg rounded-xl p-6 text-center border border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800">{plan.id}</h2>
            <p className="text-sm text-gray-500 mb-4">{plan.desc}</p>
            <p className="text-4xl font-bold text-primary mb-6">₹{plan.price}</p>
            <button
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
              onClick={() => buyCredits(plan)}
            >
              Buy {plan.credits} Credits
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BuyCredit;

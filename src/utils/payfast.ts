export interface PayFastData {
  merchant_id: string;
  merchant_key: string;
  return_url: string;
  cancel_url: string;
  notify_url: string;
  name_first?: string;
  name_last?: string;
  email_address?: string;
  cell_number?: string;
  item_name: string;
  item_description: string;
  amount: string;
  custom_int1?: string;
  custom_str1?: string;
}

export const PAYFAST_CONFIG = {
  // ✅ Use sandbox for testing. Change to https://payfast.co.za/eng/process for production
  payment_url: 'https://payment.payfast.io/eng/process',
  merchant_id: '22637983',
  merchant_key: 'njelvhisibt5j',
};

export const initiatePayFastPayment = (data: PayFastData) => {
  // Create a form and submit it to PayFast
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = PAYFAST_CONFIG.payment_url;

  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value.toString();
      form.appendChild(input);
    }
  });

  document.body.appendChild(form);
  form.submit();
};

// ✅ Call this when the user clicks "Checkout"
export function handleCheckout(cartTotal: number) {
  const payfastData: PayFastData = {
    merchant_id: PAYFAST_CONFIG.merchant_id,
    merchant_key: PAYFAST_CONFIG.merchant_key,
    return_url: 'https://malawi-crafted-cart-89287.vercel.app', // change this
    cancel_url: 'https://malawi-crafted-cart-89287.vercel.app/', // change this
    notify_url: 'https://malawi-crafted-cart-89287.vercel.app/', // change this
    item_name: 'Shopping Cart',
    item_description: 'Items purchased from your store',
    amount: cartTotal.toFixed(2), // Convert to string with 2 decimal places
  };

  initiatePayFastPayment(payfastData);
}

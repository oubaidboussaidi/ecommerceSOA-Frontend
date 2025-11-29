import api from './api';

export const createCheckoutSession = async (orderRequest) => {
    try {
        const response = await api.post('/api/payments/create-checkout-session', orderRequest);
        return response.data;
    } catch (error) {
        throw error;
    }
};

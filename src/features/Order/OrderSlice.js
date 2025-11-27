import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { createOrder, fetchAllOrders, fetchOrder } from './OrderAPI';

const initialState = {
    orders: [],
    currentOrder: null,
    totalOrders: 0,
    status: 'idle',
};

export const createOrderAsync = createAsyncThunk(
    'order/createOrder',
    async (order) => {
        console.log(order);
        const response = await createOrder(order);
        return response.data;
    }
);

export const fetchAllOrdersAsync = createAsyncThunk(
    'order/fetchOrder',
    async (order) => {
        console.log(order);
        const response = await fetchAllOrders(order);
        return response.data;
    }
)

export const orderSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        resetOrder: (state) => {
            state.currentOrder = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createOrderAsync.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(createOrderAsync.fulfilled, (state, action) => {
                state.status = 'idle';
                state.orders.push(action.payload)
                state.currentOrder = action.payload;
            })
            .addCase(fetchAllOrdersAsync.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchAllOrdersAsync.fulfilled, (state, action) => {
                state.status = 'idle';
                state.orders = action.payload.orders;
                state.totalOrders = action.payload.totalOrders;
            })
    },
});

export const { resetOrder } = orderSlice.actions;

export const selectCurrentOrder = (state) => state.order.currentOrder;
export const selectOrders = (state) => state.order.orders;
export const selectTotalOrders = (state) => state.order.totalOrders;
export const selectStatus = (state) => state.order.status;

export default orderSlice.reducer;

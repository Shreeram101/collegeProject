import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { checkAuth, createUser, loginUser, signOut } from './authAPI';

const initialState = {
  error: null,
  User: JSON.parse(localStorage.getItem('token')) || null,
  userCheaked: false,
  status: 'idle',
};

const user = JSON.parse(localStorage.getItem('token'))
console.log(user);

export const createUserAsync = createAsyncThunk(
  'user/createUser',
  async (userData) => {
    const response = await createUser(userData);
    return response.data;
  }
);

export const loginUserAsync = createAsyncThunk(
  'user/loginuser',
  async (loginInfo, { rejectWithValue }) => {
    try {
      const response = await loginUser(loginInfo)
      return response.data;
    } catch (error) {
      console.log(error);
      return rejectWithValue(error);
    }
  }
)

export const signOutAsync = createAsyncThunk(
  'user/signOut',
  async () => {
    const response = await signOut();
    return response.data;
  }
);

export const cheakAuthAsync = createAsyncThunk(
  'user/checkauth',
  async () => {
    try {
      const response = await checkAuth();
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }
)

export const authSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createUserAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(createUserAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.User = action.payload;
      })
      .addCase(loginUserAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loginUserAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.User = action.payload;
        localStorage.setItem('token', JSON.stringify(action.payload))
      })
      .addCase(loginUserAsync.rejected, (state, action) => {
        state.status = 'idle';
        state.error = action.payload;
      })
      .addCase(cheakAuthAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(cheakAuthAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.User = action.payload;
        state.userCheaked = true;
      })
      .addCase(cheakAuthAsync.rejected, (state, action) => {
        state.status = 'idle';
        state.userCheaked = true;
      })
      .addCase(signOutAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(signOutAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.User = null;
        localStorage.removeItem('token')
      })
  },
});

export const selectLoggedInUser = (state) => state.auth.User;
export const selectError = (state) => state.auth.error;
export const selectUserCheaked = (state) => state.auth.userCheaked;

export default authSlice.reducer; 
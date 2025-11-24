import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const billStore = createSlice({
  name: 'bill',
  initialState: {
    billList: [],
  },
  reducers: {
    setBillList(state, action) {
      state.billList = action.payload;
    },
    // 同步添加账单方法
    addBill(state, action) {
      state.billList.push(action.payload);
    }
  }
})

const { setBillList } = billStore.actions;
const getBillList = () => {
  return async (dispatch) => {
    const res = await axios.get('http://localhost:8888/ka');
    dispatch(setBillList(res.data));
  }
}

const addBillList = (data) => {
  return async (dispatch) => {
    const res = await axios.post('http://localhost:8888/ka', data);//加入账单
    dispatch(addBill(res.data));
  }
}

export { getBillList, addBillList }
const billReducer = billStore.reducer;
export default billReducer;
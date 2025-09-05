import { createSlice } from "@reduxjs/toolkit";

const loadFromLocalStorage = () => {
  try {
    const raw = localStorage.getItem("users_rt");
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.log(e)
  }
};

const saveToLocalStorage = (users) => {
  try {
    localStorage.setItem("users_rt", JSON.stringify(users));
  } catch (e) {
    console.log(e);
  }
};

const usersSlice = createSlice({
  name: "users",
  initialState: {
    list: loadFromLocalStorage(),
  },
  reducers: {
    addUser: (state, action) => {
      state.list.unshift(action.payload);
      saveToLocalStorage(state.list);
    },
    updateUser: (state, action) => {
      const { id, data } = action.payload;
      const idx = state.list.findIndex((u) => u.id === id);
      if (idx !== -1) state.list[idx] = { ...state.list[idx], ...data };
      saveToLocalStorage(state.list);
    },
    deleteUser: (state, action) => {
      const id = action.payload;
      state.list = state.list.filter((u) => u.id !== id);
      saveToLocalStorage(state.list);
    },
    setUsers: (state, action) => {
      state.list = action.payload;
      saveToLocalStorage(state.list);
    },
  },
});

export const { addUser, updateUser, deleteUser, setUsers } = usersSlice.actions;
export default usersSlice.reducer;

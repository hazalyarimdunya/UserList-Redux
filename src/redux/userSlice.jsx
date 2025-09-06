import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";



//API'den user'ları asenkron olarak çekmek için createAsyncThunk kullanıyoruz.
export const getUsers = createAsyncThunk("users/getUsers", async()=>{ // 'users/fetchUsers' strinng'i action ismi olarak kullanılır. orneğin; 'users/fetchUsers/fulfilled'
    const response = await fetch("https://jsonplaceholder.typicode.com/users");  //API'den veri çekiyoruz.
    return await response.json(); //veriyi json formatında döndürüyoruz.
});

const initialState = {
    users:[],//array of users
    status:"idle",   //idle, loading, succeeded, failed 
    error:null
}

export const userSlice = createSlice({
    name:"users",
    initialState,
    reducers:{
        //http istegi olmadiginda burasi kullanilir yani eğer elle ekleme/silme gibi reducer yazmak istersek buraya ekleriz.
    },
    extraReducers:(builder)=>{//builder parametreli bir fonksiyon alir.
        //http istegi oldugunda burasi kullanilir.

        //pending
        builder.addCase(getUsers.pending, (state)=>{
            state.status = "loading";
        });

        //fulfilled
        builder.addCase(getUsers.fulfilled, (state,action)=>{
            state.status = "succeeded";
            state.users = action.payload; //action.payload API'den dönen veriyi içerir.
        });

        //rejected
        builder.addCase(getUsers.rejected, (state,action)=>{
            state.status = "failed";
            state.error = action.error.message; //hata mesajını state'e ekliyoruz.
        });
    }
});

export default userSlice.reducer; //reducer'ı export ediyoruz. store.js'de kullanmak için.
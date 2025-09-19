import {createSlice} from "@reduxjs/toolkit"


// example:
// {
//     id: 124,
//     name: "Wednesday Chicken Bucket",
//     
//    quantity: 2
// }

// [{id:123,name:"Tandoori paneer", quanity:3},{id:124,name:"Tandoori chicken", quanity:2},{id:125,name:"pizza", quanity:3}]

//An action object is what you dispatch to tell Redux what change to make to the state. It must have a type property and usually includes a payload with the data needed for the update.
const cart = createSlice({
    name: 'cartslice',
    initialState: {
        items:[],
        count:0,
    },
    reducers:{
        // add new item to store
       // The first argument is the current state of the slice. The reducer uses this to get the latest data.
       //The second argument is the action object that was dispatched. This object contains a type that identifies the action and a payload with the data required for the state update.
       addItems:(state,action)=>{
        // action is basically conatains type and payload(data ) 
            state.items.push({...action.payload, quantity:1});
            state.count++;
       },
       // check with id if present then inc its quantity
       IncrementItems: (state,action)=>{
         const element =  state.items.find(item=> item.id===action.payload.id); 
         element.quantity+=1;
         state.count++;
       },
        // check with id if present then dec its quantity

       DecrementItems: (state,action)=>{
        const element =  state.items.find(item=> item.id===action.payload.id);
        if(element.quantity>1){
            element.quantity-=1;
        }

        else{
            state.items = state.items.filter(item=> item.id!=action.payload.id);
        }
        state.count--;
       }
    }
})

export const {addItems, IncrementItems, DecrementItems} = cart.actions;
export default cart.reducer;
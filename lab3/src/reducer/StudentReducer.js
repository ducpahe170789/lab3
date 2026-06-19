export const initialState = [
{
    id:1,
    name:"John",
    age:20,
    major:"Information Technology"
}
];


export default function reducer(state,action){

switch(action.type){


case "ADD":

return [
    ...state,
    action.payload
];



case "UPDATE":

return state.map(student=>

student.id === action.payload.id

? action.payload

: student

);



case "DELETE":

return state.filter(
student=>student.id !== action.payload
);



default:

return state;

}

}
export function reducer (state, action) {
    switch (action.type) {
        case "ADD":
            return [
                ...state,
                {id: crypto.randomUUID(), text: action.text, completed: false }
            ];
        case "DELETE":
            return state.filter(item => item.id !== action.id);

        case "TOGGLE":
            return state.map(item => 
                item.id === action.id
                 ? {...item, completed: !item.completed }
                 :item
            );

        default:
            return state;
    }
}
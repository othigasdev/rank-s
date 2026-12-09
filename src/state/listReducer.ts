import { type Library, type ListActions } from "../types.ts"

export function listReducer(state: Library, action: ListActions): Library {
    switch(action.type) {
        case "CREATE_LIST" :{
            const newList = action.payload.list
            return { 
                order: [newList.id, ...state.order], 
                lists: {
                    ...state.lists,  
                    [newList.id]: newList 
                }
            }
        }
        case "DELETE_LIST": {
            const { id } = action.payload
        
            const lists = { ...state.lists }
            delete lists[id]
        
            return {
                order: state.order.filter((listId) => listId !== id),
                lists,
            }
        }
    }
    return state
}
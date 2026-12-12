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
        case "RENAME_LIST": {
            const { id, title, now } = action.payload
            const list = state.lists[id]
            if (!list) return state
        
            const listRenamed = {
                ...list,
                title: title.trim() || "Sem título",
                updatedAt: now,
            }   
                 
            return {
                ...state,
                lists: { ...state.lists, [id]: listRenamed },
            }
        }
    }
    return state
}
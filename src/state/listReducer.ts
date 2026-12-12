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
        case "DUPLICATE_LIST": {
            const { id, newId, now } = action.payload
            const list = state.lists[id]
            if (!list) return state
        
            const listDuplicated = {
                ...list,
                id: newId,
                title: `${list.title} (cópia)`,
                createdAt: now,
                updatedAt: now,
            }
        
            const index = state.order.indexOf(id)
        
            return {
                order: state.order.toSpliced(index + 1, 0, newId),
                lists: { ...state.lists, [newId]: listDuplicated },
            }
        }
    }
}
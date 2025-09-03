import { ADD_TO_CARD,REMOVE_FROM_CARD } from "./constant"

export function addToCard(item){
    return{
        type:ADD_TO_CARD,
        data:item
    }

}
export function removeFromCard(item){
    return{
        type:REMOVE_FROM_CARD,
        data:item
    }

}


import {useEffect} from "react"

import {saveBoard} from "../utils/storage"

export function useLocalStorage(state:any){

useEffect(()=>{

saveBoard(state)

},[state])

}
import { useReducer } from "react"

import Board from "./components/Board"

import { boardReducer } from "./reducers/boardReducer"

import { loadBoard } from "./utils/storage"

import { useLocalStorage } from "./hooks/useLocalStorage"

function App(){

const [state,dispatch]=useReducer(

boardReducer,

loadBoard()

)

useLocalStorage(state)

return(

<Board

state={state}

dispatch={dispatch}

/>

)

}

export default App
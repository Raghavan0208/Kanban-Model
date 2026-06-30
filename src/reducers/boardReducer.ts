import type {
    Action,
    BoardState
} from "../types"

export function boardReducer(
state:BoardState,
action:Action
):BoardState{

switch(action.type){

case "ADD_TASK":

return{

...state,

tasks:[
...state.tasks,
action.payload
]

}

case "DELETE_TASK":

return{

...state,

tasks:

state.tasks.filter(
t=>
t.id!==action.payload
)

}

case "MOVE_TASK":

return{

...state,

tasks:

state.tasks.map(

task=>

task.id===action.payload.id

?

{
...task,
column:
action.payload.column
}

:

task

)

}

default:

return state

}

}
const KEY="FLOW_BOARD"

export const saveBoard=(data:any)=>{

localStorage.setItem(
KEY,
JSON.stringify(data)
)

}

export const loadBoard=()=>{

try{

const state=

localStorage.getItem(KEY)

return state

? JSON.parse(state)

: { tasks:[] }

}

catch{

return {

tasks:[]

}

}

}
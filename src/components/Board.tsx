import {useState} from "react"

import {DndContext} from "@dnd-kit/core"

import Column from "./Column"

import AddTaskModal from "./AddTaskModel"

import { COLUMNS } from "../constants/columns"

type Props={

state:any

dispatch:any

}

function Board({

state,

dispatch

}:Props){

const [

open,

setOpen

]

=

useState(false)

const onDragEnd=(

event:any

)=>{

const {

active,

over

}

=

event

if(
!over
)
return

dispatch({

type:
"MOVE_TASK",

payload:{

id:
String(active.id),

column:
over.id

}

})

}

return(

<div
className="
max-w-7xl
mx-auto
p-6
md:p-10
"
>

<div
className="
relative
overflow-hidden
rounded-2xl
bg-[#6f7ae3]
mb-8
px-8
py-10
flex
items-center
justify-between
gap-6
"
>

<h1
className="
font-['Roboto_Slab']
font-black
uppercase
tracking-wide
text-[#d6ffd6]
text-4xl
md:text-6xl
leading-none
"
>

Kanban Board

</h1>

<button

onClick={()=>

setOpen(true)

}

className="
shrink-0
bg-[#d6ffd6]
text-[#3a3f7a]
font-bold
px-5
py-3
rounded-lg
shadow-md
hover:brightness-95
transition
"

>

+ Add Task

</button>

</div>

<DndContext

onDragEnd={
onDragEnd
}

>

<div
className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-6
"
>

{

COLUMNS.map(

(column,index)=>

(

<Column

key={column.id}

index={index+1}

title={column.title}

column={column.id}

tasks={

state.tasks.filter(

(task:any)=>

task.column===

column.id

)

}

dispatch={dispatch}

/>

)

)

}

</div>

</DndContext>

{

open&&

<AddTaskModal

close={()=>

setOpen(false)

}

dispatch={dispatch}

/>

}

</div>

)

}

export default Board

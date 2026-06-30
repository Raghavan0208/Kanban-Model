import {

useDroppable

}

from "@dnd-kit/core"

import TaskCard from "./TaskCard"

type Props={

title:string

column:string

tasks:any[]

dispatch:any

index:number

}

function Column({

title,

column,

tasks,

dispatch,

index

}:Props){

const {

setNodeRef,

isOver

}

=

useDroppable({

id:column

})

return(

<div

ref={setNodeRef}

className={`

rounded-2xl

p-5

min-h-[480px]

transition-colors

${
isOver

?

"bg-blue-100"

:

"bg-gray-200"

}

`}

>

<div
className="flex items-center gap-2 mb-4"
>

<span
className="
flex
items-center
justify-center
w-7
h-7
rounded-full
bg-[#d6ffd6]
text-sm
font-bold
text-[#3a3f7a]
"
>

{index}

</span>

<h2
className="text-base font-bold tracking-wide"
>

{title.toUpperCase()}

</h2>

</div>

{

tasks.length===0

?

(

<div
className="
text-center
text-gray-500
text-sm
py-6
"
>

No tasks in this column

</div>

)

:

(

<div
className="space-y-3"
>

{

tasks.map(

(task:any)=>

(

<TaskCard

key={task.id}

task={task}

dispatch={dispatch}

/>

)

)

}

</div>

)

}

</div>

)

}

export default Column

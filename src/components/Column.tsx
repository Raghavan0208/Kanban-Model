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

}

function Column({

title,

column,

tasks,

dispatch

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

rounded-xl

p-5

min-h-[500px]

${
isOver

?

"bg-blue-100"

:

"bg-white"

}

shadow

`}

>

<h2
className="text-xl font-bold mb-4"
>

{title}

</h2>

{

tasks.length===0

?

(

<div
className="
text-center
text-gray-400
"
>

No tasks in this column

</div>

)

:

(

<div
className="space-y-4"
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
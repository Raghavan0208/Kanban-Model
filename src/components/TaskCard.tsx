import {

useDraggable

}

from "@dnd-kit/core"

type Props={

task:any

dispatch:any

}

function TaskCard({

task,

dispatch

}:Props){

const {

attributes,

listeners,

setNodeRef,

transform

}

=

useDraggable({

id:task.id

})

const style={

transform:

transform

?

`translate(
${transform.x}px,
${transform.y}px
)`

:

undefined

}

return(

<div

ref={setNodeRef}

style={style}

{...listeners}

{...attributes}

className="
border
rounded
bg-white
p-4
cursor-move
shadow
"

>

<h3
className="
font-bold
"
>

{task.title}

</h3>

<p
className="
mt-2
mb-4
"
>

{task.description}

</p>

<div
className="
flex
justify-end
"
>

<button

onClick={()=>

dispatch({

type:
"DELETE_TASK",

payload:
task.id

})

}

className="
text-red-500
"

>

Delete

</button>

</div>

</div>

)

}

export default TaskCard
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
rounded-lg
bg-[#d6ffd6]
p-4
cursor-move
shadow-sm
hover:shadow-md
transition-shadow
"

>

<h3
className="
font-bold
text-[#2c2f4a]
"
>

{task.title}

</h3>

<p
className="
mt-2
mb-3
text-sm
text-[#3a3f5c]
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

<button onPointerDown={(e)=> e.stopPropagation()}
onClick={()=>
dispatch({
type:
"DELETE_TASK",

payload:
task.id
})
}
className="
text-xs
font-semibold
text-red-500
hover:text-red-600
"
>

Delete

</button>

</div>

</div>

)

}

export default TaskCard

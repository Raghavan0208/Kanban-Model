export type ColumnType =
  | "todo"
  | "progress"
  | "done"

export interface Task {
  id: string
  title: string
  description: string
  column: ColumnType
  createdAt: number
}

export interface BoardState {
  tasks: Task[]
}

export type Action =
  | {
      type: "ADD_TASK"
      payload: Task
    }

  | {
      type: "DELETE_TASK"
      payload: string
    }

  | {
      type: "MOVE_TASK"
      payload: {
        id: string
        column: ColumnType
      }
    }
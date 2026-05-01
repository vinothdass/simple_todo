import {Component} from 'react'
import './index.css'

const TodoItem = props => {
  const {title, id, deleteTodo} = props
  const onDelete = () => {
    deleteTodo(id)
  }
  return (
    <li className="todo-container">
      <p>{title}</p>
      <button onClick={onDelete}>Delete</button>
    </li>
  )
}

export default TodoItem

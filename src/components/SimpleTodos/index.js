import {Component} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]

class SimpleTodos extends Component {
  state = {
    list: initialTodosList,
  }

  deleteTodo = uniqueNo => {
    const filteredTodos = this.state.list.filter(todo => {
      return todo.id !== uniqueNo
    })

    this.setState({
      list: filteredTodos,
    })
  }

  render() {
    const {list} = this.state
    return (
      <div className="simple-container">
        <h1>Simple Todos</h1>
        <ul className="list-container">
          { list.map(todo => {
            return (
              <TodoItem
                deleteTodo={this.deleteTodo}
                key={todo.id}
                id={todo.id}
                title={todo.title}
              />
            )
          })}
        </ul>
      </div>
    )
  }
}

export default SimpleTodos

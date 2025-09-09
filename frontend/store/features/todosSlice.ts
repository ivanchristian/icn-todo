'use client'
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { apiAuth } from '../../lib/api'

export type Todo = { id: number, title: string, completed: boolean }

export const fetchTodos = createAsyncThunk('todos/fetch', async () => {
  return await apiAuth('/todos', { method:'GET' })
})

export const addTodo = createAsyncThunk('todos/add', async (title: string) => {
  return await apiAuth('/todos', { method:'POST', body: { title } })
})

export const toggleTodo = createAsyncThunk('todos/toggle', async (todo: Todo) => {
  return await apiAuth(`/todos/${todo.id}`, { method:'PATCH', body: { completed: !todo.completed } })
})

export const removeTodo = createAsyncThunk('todos/remove', async (id: number) => {
  await apiAuth(`/todos/${id}`, { method:'DELETE' })
  return id
})

type TodosState = { items: Todo[] }
const initialState: TodosState = { items: [] }

const slice = createSlice({
  name: 'todos',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.fulfilled, (state, action: PayloadAction<Todo[]>) => { state.items = action.payload })
      .addCase(addTodo.fulfilled, (state, action: PayloadAction<Todo>) => { state.items.unshift(action.payload) })
      .addCase(toggleTodo.fulfilled, (state, action: PayloadAction<Todo>) => {
        const idx = state.items.findIndex(i => i.id === action.payload.id)
        if (idx >= 0) state.items[idx] = action.payload
      })
      .addCase(removeTodo.fulfilled, (state, action: PayloadAction<number>) => {
        state.items = state.items.filter(i => i.id !== action.payload)
      })
  }
})

export const selectTodos = (state: any) => state.todos as TodosState
export default slice.reducer

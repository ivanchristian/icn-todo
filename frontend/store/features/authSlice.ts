'use client'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import Cookies from 'js-cookie'
import { api } from '../../lib/api'

type AuthState = { token: string | null, user: { id: number, email: string } | null }
const initialState: AuthState = { token: Cookies.get('token') || null, user: null as any }

export const loginThunk = createAsyncThunk('auth/login', async ({ email, password }: { email: string, password: string }) => {
  const res = await api('/auth/login', { method: 'POST', body: { email, password } })
  Cookies.set('token', res.access_token)
  return res
})

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null
      state.user = null as any
      Cookies.remove('token')
    }
  },
  extraReducers: (builder) => {
    builder.addCase(loginThunk.fulfilled, (state, action) => {
      state.token = action.payload.access_token
      state.user = action.payload.user
    })
  }
})

export const { logout } = slice.actions
export const selectAuth = (state: any) => state.auth as AuthState
export default slice.reducer

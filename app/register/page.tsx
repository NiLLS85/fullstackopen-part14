"use client"

import { useActionState } from "react"
import { registerUser, RegisterState } from "../actions/users"

const initialState: RegisterState = { errors: {} }

const FieldError = ({ field, message }: { field: string; message?: string }) =>
  message ? (
    <p style={{ color: "red" }} data-testid={`${field}-error`}>
      {message}
    </p>
  ) : null

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            name="username"
            defaultValue={state.values?.username}
          />
          <FieldError field="username" message={state.errors.username} />
        </div>
        <div>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            defaultValue={state.values?.name}
          />
          <FieldError field="name" message={state.errors.name} />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" />
          <FieldError field="password" message={state.errors.password} />
        </div>
        <div>
          <label htmlFor="passwordConfirm">Confirm Password</label>
          <input id="passwordConfirm" type="password" name="passwordConfirm" />
          <FieldError
            field="passwordConfirm"
            message={state.errors.passwordConfirm}
          />
        </div>
        <button type="submit" data-testid="register-button">
          Register
        </button>
      </form>
    </div>
  )
}

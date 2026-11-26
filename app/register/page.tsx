"use client"

import { useActionState } from "react"
import { registerUser, RegisterState } from "../actions/users"
import FieldError from "../components/FieldError"

const initialState: RegisterState = { errors: {} }

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <div className="page max-w-md">
      <h2 className="page-title">Register</h2>
      <form action={formAction} className="card space-y-4">
        <div>
          <label htmlFor="username" className="label">
            Username
          </label>
          <input
            id="username"
            type="text"
            name="username"
            defaultValue={state.values?.username}
            className="input"
          />
          <FieldError field="username" message={state.errors.username} />
        </div>
        <div>
          <label htmlFor="name" className="label">
            Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            defaultValue={state.values?.name}
            className="input"
          />
          <FieldError field="name" message={state.errors.name} />
        </div>
        <div>
          <label htmlFor="password" className="label">
            Password
          </label>
          <input id="password" type="password" name="password" className="input" />
          <FieldError field="password" message={state.errors.password} />
        </div>
        <div>
          <label htmlFor="passwordConfirm" className="label">
            Confirm Password
          </label>
          <input
            id="passwordConfirm"
            type="password"
            name="passwordConfirm"
            className="input"
          />
          <FieldError
            field="passwordConfirm"
            message={state.errors.passwordConfirm}
          />
        </div>
        <button
          type="submit"
          data-testid="register-button"
          className="btn-primary w-full"
        >
          Register
        </button>
      </form>
    </div>
  )
}

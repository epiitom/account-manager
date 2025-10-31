"use client"

import { useAuth } from "../context/auth-context"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"

export default function Home() {
  const { user, isLoading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/login")
    }
  }, [user, isLoading, navigate])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Welcome!</h1>
          <p className="text-gray-600">Hello, {user.name}</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => navigate("/account")}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            View Account
          </button>
          <button
            onClick={() => {
              localStorage.removeItem("currentUser")
              navigate("/login")
            }}
            className="w-full px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}

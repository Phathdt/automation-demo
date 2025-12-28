import { UserForm } from "@/components/user-form"
import { Toaster } from "@/components/ui/sonner"

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center">User Form</h1>
        <UserForm />
      </div>
      <Toaster />
    </div>
  )
}

export default App

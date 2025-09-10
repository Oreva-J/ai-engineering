import { useEffect, useState } from "react"
import { Button } from "./components/ui/button"


function App() {
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetch("/api/hello")
      .then(res => res.json())
      .then(data => setMessage(data.message))
  }, [])
  return (
    <div>
      <h1 className="text-4xl p-5 font-bold">{message}</h1>
      <Button variant={"outline"}>Click me</Button>
    </div>
    )
}

export default App

// import Chatbot from "./components/chat/Chatbot"
import ReviewList from "./components/reviews/ReviewList"


function App() {
  
  return (
    <div className="h-screen w-full p-8">
      {/* <Chatbot /> */}
      <ReviewList productId={2} />
    </div>
    )
}

export default App

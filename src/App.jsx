import Benefits from "./components/Benefits"
import Courses from "./components/Courses"
import FreqQuestions from "./components/FreqQuestions"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Testimonials from "./components/Testimonials"

const App = () => {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl my-4 px-6">
        <Hero />
        <Benefits />
        <Courses />
        <Testimonials />
        <FreqQuestions />
      </main>
    </>
  )
}

export default App
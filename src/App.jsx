import Benefits from "./components/Benefits"
import Courses from "./components/Courses"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Testimonials from "./components/Testimonials"

const App = () => {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl my-4 px-6">
        <Hero />
        <Benefits />
        <Courses />
        <Testimonials />
      </main>
    </>
  )
}

export default App
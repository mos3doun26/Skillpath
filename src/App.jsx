import Benefits from "./components/Benefits"
import Header from "./components/Header"
import Hero from "./components/Hero"

const App = () => {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl my-4 px-6">
        <Hero />
        <Benefits />
      </main>
    </>
  )
}

export default App
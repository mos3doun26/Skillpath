import Header from "./components/Header"
import Hero from "./components/Hero"

const App = () => {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl">
        <Hero />
      </main>
    </>
  )
}

export default App
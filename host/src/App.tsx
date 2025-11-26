import './App.css'

function App() {
  return (
    <>
      <h1>Host website with embedded website</h1>
      <p className='mb-10'>Here will be an embedded app</p>
      <div className='w-[1200px]'>
        <embedded-app
            width="1200px"
            height="900px"
            className="flex h-full flex-1"
        >
        </embedded-app>
      </div>
    </>
  )
}

export default App

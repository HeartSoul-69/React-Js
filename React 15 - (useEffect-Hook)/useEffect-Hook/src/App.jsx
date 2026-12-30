// useEffect() = React Hook that tells React DO SOME CODE WHEN (pick one) :
//               This component re-renders 
//               This component mounts
//               The state of a value 

//useEffect (function , [dependencies])

// 1. useEffect(() => {})                   // Runs after re-renders
// 2. useEffect(() => {}, [])               // Runs only on mount
// 3. useEffect(() => {}, [value])          // Runs on mount + when value changes

// USES
// #1 Event Listners
// #2 DOM manipulation
// #3 Subscriptions (real-time updates)
// #4 Fetching DAta from an API
// #5 Clean up when a component unmounts



// import Effect_Hook from './useEffect-Hook.jsx'
import Effect_Hook2 from './useEffect-Hook2.jsx'

function App () {
    return(
        <>
            {/* <Effect_Hook/> */}
            <Effect_Hook2/>
        </>
    )
}

export default App;
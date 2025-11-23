import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { UserProfile } from './components/UserProfile/UserProfile'
import { UserProfileCC } from './components/UserProfileCC/UserProfileCC'
import { RestrictedArea } from './components/RestrictedArea/RestrictedArea'
import { ShoppingList } from './components/ShoppingList/ShoppingList'


const data = {
  name: "Yarin",
  status: "developer",
  avatar: "/Yarin.jpg",
  // hasDesignSkills: true,
}

const products = [{ id: 1, name: "Banana" }, { id: 2, name: "Lentils" }, {id:3, name:"Spinach"}];

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <RestrictedArea allowed>
        <UserProfile data={data} />
        <ShoppingList products={products}/>
      </RestrictedArea>
      {/* <UserProfile data={data} />
      <UserProfileCC data={data}/> */}
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App

import Button from "./components/Button"
import Input from "./components/Input"



function App() {

  const OnClickEvent = () => {
    console.log("Button clicked")
  }
  const onChangeInput = () => {
    console.log("Input changed: ");
  }
  return (
    <div>
      <h1>Hello, World!</h1>
      <Button type="button" onClick={OnClickEvent}/>
      <Input id="1" placeholder="Enter your name" label="Name" type="name"  onChange={onChangeInput}/>
    </div>
  )
}

export default App

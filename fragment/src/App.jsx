import { Fragment } from "react";

function App() {
  return (

    <>
      <h3>Fragment remove extra parent ellements</h3>
      <p>hum react js me 2 aur ziyadah elements eik sath use nhi kar sakhtey.</p>
      <p>react js me html elements eik object ki tarah treat kiye jaatey he</p>
      <p>aur hum js me 2 objects bhi eik sath use nhi kar sakhtey</p>
      <h1>shortcut of fragment: empty tag</h1>
      <Data></Data>
    </>
  );
}

function Data() {
  return (
    <Fragment>
      <h4>Fragment in react js</h4>
      <h4>Fragment in react js</h4>
      <h4>Fragment in react js</h4>
      <h4>Fragment in react js</h4>
      <h4>Fragment in react js</h4>
      <h4>Fragment in react js</h4>
      <h4>Fragment in react js</h4>
      <h4>Fragment in react js</h4>
    </Fragment>
  )
}

export default App;
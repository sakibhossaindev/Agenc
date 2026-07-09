import  Container  from './components/Container'
import React from 'react'
import Image from './components/Image'
import bennar from './assets/hero.png'


const App = () => {
  return (
    <Container>
      <Image src={"bennar"} />
    </Container>
  )
}

export default App
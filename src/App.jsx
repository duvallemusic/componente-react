import CardProduto from './components/CardProduto'
import styled from 'styled-components'

const AppContainer = styled.main`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  box-sizing: border-box;
`

const CardsWrapper = styled.section`
  margin-top: 1rem;
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  justify-content: center;
`

function App() {
  const produto = {
    nome: 'Fone Bluetooth Pro',
    preco: 'R$ 299,90',
  }

  return (
    <AppContainer>
      <h1>Catálogo de Produtos</h1>
      <CardsWrapper>
        <CardProduto
          nome={produto.nome}
          preco={produto.preco}
          adicionado={false}
        />
        <CardProduto
          nome="Teclado Mecânico RGB"
          preco="R$ 459,90"
          adicionado
        />
      </CardsWrapper>
    </AppContainer>
  )
}

export default App

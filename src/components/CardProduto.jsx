import { useState } from 'react'
import {
  BotaoCarrinho,
  CardContainer,
  NomeProduto,
  PrecoProduto,
} from './CardProduto.styles'

function CardProduto({ nome, preco, adicionado }) {
  const [itemAdicionado, setItemAdicionado] = useState(adicionado)

  const alternarCarrinho = () => {
    setItemAdicionado((estadoAtual) => !estadoAtual)
  }

  return (
    <CardContainer>
      <NomeProduto>{nome}</NomeProduto>
      <PrecoProduto>{preco}</PrecoProduto>
      <BotaoCarrinho adicionado={itemAdicionado} onClick={alternarCarrinho}>
        Adicionar ao carrinho
      </BotaoCarrinho>
    </CardContainer>
  )
}

export default CardProduto

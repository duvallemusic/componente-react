import {
  BotaoCarrinho,
  CardContainer,
  NomeProduto,
  PrecoProduto,
} from './CardProduto.styles'

function CardProduto({ nome, preco, adicionado }) {
  return (
    <CardContainer>
      <NomeProduto>{nome}</NomeProduto>
      <PrecoProduto>{preco}</PrecoProduto>
      <BotaoCarrinho adicionado={adicionado}>
        Adicionar ao carrinho
      </BotaoCarrinho>
    </CardContainer>
  )
}

export default CardProduto

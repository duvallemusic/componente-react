import styled from 'styled-components'

export const CardContainer = styled.article`
  width: 320px;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #dee2e6;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

export const NomeProduto = styled.h2`
  margin: 0;
  font-size: 1.2rem;
  color: #212529;
`

export const PrecoProduto = styled.p`
  margin: 0;
  font-size: 1rem;
  color: #495057;
  font-weight: 600;
`

export const BotaoCarrinho = styled.button`
  margin-top: 0.5rem;
  padding: 0.65rem 1rem;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  color: #ffffff;
  cursor: pointer;
  background-color: ${({ adicionado }) => (adicionado ? '#198754' : '#6c757d')};
  transition: filter 0.2s ease-in-out;

  &:hover {
    filter: brightness(0.95);
  }
`

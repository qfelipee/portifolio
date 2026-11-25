/* Cabeçalho padrão das seções: rótulo numerado + título + descrição opcional */
function TituloSecao({ numero, rotulo, titulo, descricao }) {
  return (
    <header className="secao-cabecalho">
      <p className="secao-rotulo">
        <span aria-hidden="true">{numero}</span>
        {rotulo}
      </p>
      <h2>{titulo}</h2>
      {descricao && <p className="secao-descricao">{descricao}</p>}
    </header>
  )
}

export default TituloSecao

function Filme() {
  return <h1>Jurassic Park</h1>;
}

function Genero() {
  return <h2>Ficção</h2>;
}

function Descricao() {
  return (
    <p>
      Jurassic Park: O Parque dos Dinossauros (1993), dirigido por Steven Spielberg,
      é um clássico de ficção científica e aventura que narra a criação de um parque
      temático em uma ilha remota, onde dinossauros foram clonados através de engenharia genética.
    </p>
  );
}

function Botao() {
  return <button>Ver mais</button>;
}

function App() {
  return (
    <div className="caixa">
      <Filme/>
      <Genero/>
      <Descricao/>
      <Botao/>
    </div>
  );
}

export default App;

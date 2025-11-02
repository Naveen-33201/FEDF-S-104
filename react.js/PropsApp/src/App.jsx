function Student(props) {
  return (
    <h2>Hello, {props.name}!</h2>
  );
}

function App() {
  return (
    <div>
      <Student name="Naveen" />
      <Student name="mod" />
    </div>
  );
}

export default App;

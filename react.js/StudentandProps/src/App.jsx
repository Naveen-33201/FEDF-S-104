






function App() {
  const {marks, setmarks}=usestate(85);
  return (
    <div>
   <Student name="Naveen" score={marks} />
   <button onClick={()=>setmarks(marks+5)}>Increase Marks</button>
    </div>
  );
}
export default App;
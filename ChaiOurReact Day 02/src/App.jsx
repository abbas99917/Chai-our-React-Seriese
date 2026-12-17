import Card from "./Componentss/Card"


function App(){
  return(
    <>
   <div className="flex">
     <Card name="muhammad" age={28}/>
    <Card name="uzair" age={20} />
   </div>
    </>
  )
}
export default App
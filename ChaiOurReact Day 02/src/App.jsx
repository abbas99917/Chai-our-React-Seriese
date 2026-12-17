import Card from "./Componentss/Card"


function App(){
  return(
    <>
   <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
     <Card name="laptop" price={3982} rating={4.3} />
    <Card name="watch"  price={999} rating={4.3} />
    <Card name="watch"  price={999} rating={4.3} />
    <Card name="watch"  price={999} rating={4.3} />
    <Card name="watch"  price={999} rating={4.3} />
   </div>
    </>
  )
}
export default App

const Card = ({name,age}) => {
  return (
     <div className='w-100 h-80 bg-green-400 rounded-sm m-3'>
        <p>{name}</p>
        <p>{age}</p>
     </div>
  
  )
}

export default Card;

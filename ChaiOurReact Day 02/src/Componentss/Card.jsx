
const Card = ({name,price,rating}) => {
  return (
    <div className="bg-gray-300 p-3 m-3 rounded-sm">
    <img className="w-full h-48 object-contain rounded-lg" src="https://i.pinimg.com/736x/20/d1/53/20d1534351da210a9f0caadb6ba02bae.jpg" alt={name}
  />

  <div className="flex flex-col gap-2 mt-3">
    <p className="text-lg font-bold text-gray-800">{name}</p>

    <p className="text-xl font-semibold text-green-600">${price}</p>

    <p className="text-sm text-yellow-500 font-medium">⭐ {rating}</p>

    <button className="bg-blue-600 hover:bg-blue-800 text-white py-2 rounded-lg font-semibold transition-colors duration-300">
      Add to Cart
    </button>
  </div>

</div>
  
  )
}

export default Card;

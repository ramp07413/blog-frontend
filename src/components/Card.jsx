const Card = ({ title, content, image, className = "" }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden ${className}`}>
      {image && (
        <img 
          src={image} 
          alt={title} 
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        {title && (
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            {title}
          </h3>
        )}
        {content && (
          <p className="text-gray-600">
            {content}
          </p>
        )}
      </div>
    </div>
  )
}

export default Card

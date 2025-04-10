interface Product {
  title: string;
  description: string;
  link: string;
  thumbnail: string;
}

const Card: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className="w-52 m-4 text-center">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-36 object-cover"
      />
      <h3 className="text-lg font-semibold mt-2">{product.title}</h3>
      <p className="text-sm text-gray-600 mt-1">{product.description}</p>
      <a
        href={product.link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:underline mt-2 inline-block"
      >
        View Project
      </a>
    </div>
  );
};

export default Card;

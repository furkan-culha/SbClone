const ProductSkeleton = () => {



  return (
    <div className="flex gap-10 md:gap-16 overflow-hidden px-2 md:px-10">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="flex flex-col items-center flex-shrink-0 w-36 md:w-52 animate-pulse"
        >
          {/* Yuvarlak Resim Yeri */}
          <div className="w-36 h-36 md:w-52 md:h-52 rounded-full bg-gray-200 shadow-inner" />
          {/* Yazı Yeri */}
          <div className="mt-4 h-4 w-24 bg-gray-200 rounded-full" />
          <div className="mt-2 h-3 w-16 bg-gray-100 rounded-full" />
        </div>
      ))}
    </div>
  );
};

export default ProductSkeleton;

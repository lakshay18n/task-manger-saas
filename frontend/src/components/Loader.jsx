const Loader = () => {
  return (
    <div className="flex flex-col gap-4 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 h-32 flex flex-col gap-3">
          <div className="flex gap-2">
            <div className="h-4 w-12 bg-gray-100 rounded-full"></div>
            <div className="h-4 w-16 bg-gray-100 rounded-full"></div>
          </div>
          <div className="h-6 w-3/4 bg-gray-50 rounded-lg"></div>
          <div className="h-4 w-1/2 bg-gray-50 rounded-lg"></div>
        </div>
      ))}
    </div>
  );
};

export default Loader;

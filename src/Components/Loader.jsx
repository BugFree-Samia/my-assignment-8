const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="flex flex-col justify-center items-center h-[70vh] space-y-3">
      <img
        src="/assets/logo.png"
        alt="loading"
        className="w-10 animate-spin"
      />
      <p className="text-blue-500 font-medium">{text}</p>
    </div>
  );
};

export default Loader;

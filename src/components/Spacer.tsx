function Spacer() {
  return (
    <div className="relative z-10">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-gray-900 via-gray-800/40 to-transparent blur-xl opacity-60" />
      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-gray-900 via-gray-800/40 to-transparent blur-xl opacity-60" />
      <div className="h-16" />
    </div>
  );
}

export default Spacer;

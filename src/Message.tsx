

function Message() {
  return (
    <>
      <nav className="w-full flex justify-between items-center px-4 py-3 overflow-hidden box-border">
        <div className="flex items-center gap-3">
          <img className="rounded-3xl object-cover" width="30px" height="30px" alt="logo" src="react.svg" />
          <p className="font-medium text-md sm:text-base whitespace-nowrap">Sumanth.site</p>
        </div>
        <div className="text-gray-400 text-sm sm:text-sm font-mono whitespace-nowrap">11:16:59 PM</div>
      </nav>
    </>
  );
}

export default Message;
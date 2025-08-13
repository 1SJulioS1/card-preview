import cover from "./assets/illustration-article.svg";
import user from "./assets/image-avatar.webp";
function App() {
  return (
    <>
      <main className="flex justify-center items-center bg-yellow-300/95 min-h-screen font-figtree">
        <article className="max-w-[375px] h-auto bg-white rounded-xl shadow-[10px_10px_rgba(0,0,0,1)] border-1">
          <div className="flex flex-col h-auto gap-3.5 px-5 my-5">
            <img
              src={cover}
              alt="Blog image preview"
              className="max-w-90 h-auto rounded-xl "
            />

            <span className="text-center  max-w-20 p-1 rounded-md bg-yellow-300/95 text-[16px] font-bold ">
              Learning
            </span>
            <span className="text-[14px] font-figtree -mt-0.5">
              Published 21 Dec 2023
            </span>
            <h1 className="text-[20px] font-bold">HTML & CSS foundations</h1>
            <p className=" text-[16px] text-[hsl(0_0%_42%)]">
              These languages are the backbone of every website, defining
              structure, content, and presentation
            </p>
            <div className="flex items-center gap-4">
              <img
                src={user}
                alt="User avatar"
                className="w-10 h-10 rounded-full"
              />
              <span className="text-[16px] font-bold">Greg Hooper</span>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}

export default App;

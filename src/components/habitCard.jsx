const HabitCard = ({ habits , onDelete , onToggle }) => {

  return (
    <div className="p-5">
      <h1 className="text-5xl text-gray-400 font-medium mb-5">
        Your Habits...
      </h1>

      <div className="flex flex-wrap gap-5">
        {habits.map((elem) => (
          <div
            key={elem.id}
            className='bg-gray-500 flex justify-between flex-col p-5 h-80 w-70 rounded-xl text-white bg-[url("https://img.freepik.com/premium-photo/black-book-blank-cover-mockup_804876-7.jpg?semt=ais_hybrid&w=740&q=80")] bg-cover [mask-image:radial-gradient(circle,black_30%,transparent_100%)]'
          >
            <div>
              <h2 className={`text-xl text-center font-bold ${elem.completed ? 'line-through text-green-300' : 'text-black'}`}>
              {elem.habit}
            </h2>

              <p className="text-gray-900 pl-8 pr-5 text-lg font-medium mt-3">
                {elem.note}
              </p>
            </div>

            <div>
            <p className="text-yellow-400 text-center mt-2">🔥 Streak: {elem.streak}</p>
            <p className="text-center mt-1">
              Status: {elem.completed ? "Done ✅" : "Not Done ❌"}
            </p>
          </div>

          <div className="flex gap-2 mt-3">

          <button
              onClick={() => onToggle(elem.id)}
              className="bg-blue-400/70 w-1/2 p-2 rounded-lg hover:bg-blue-600 transition"
            >
              {elem.completed ? "Undo" : "Done"}
            </button>

            <button
              onClick={() => onDelete(elem.id)}
              className='bg-red-400/70 w-full text-black text-s rounded-xl active:scale-95 p-1 font-medium'
            >
              Delete
            </button>
            </div>
          </div>
          
        ))}
      </div>
      
    </div>
  );
};

export default HabitCard;

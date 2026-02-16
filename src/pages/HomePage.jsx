import { useState } from 'react';
import HabitCard from '../components/HabitCard';

const Home = () => {

  const [habit, setHabit] = useState('');
  const [note, setNote] = useState('');
  const [habitDiv, setHabitDiv] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (habit.trim() === '' || note.trim() === '') {
      alert("Enter Habit or Note before adding a Habit...");
      return;
    }

    const newHabit = {
      id: Date.now(),
      habit,
      note,
      completed: false,
      streak: 0
    };

    setHabitDiv(prev => [...prev, newHabit]);

    setHabit('');
    setNote('');
  };

  const handleDelete = (id) => {
    setHabitDiv(prev => prev.filter(h => h.id !== id));
  };

  const handleToggle = (id) => {
    setHabitDiv(prev =>
      prev.map(h =>
        h.id === id
          ? {
              ...h,
              completed: !h.completed,
              streak: !h.completed ? h.streak + 1 : h.streak
            }
          : h
      )
    );
  };

  return (
    <div className='bg-black min-h-screen text-white'>
      
      <h1 className='text-3xl font-bold text-center pt-8'>
        Track Your Habits
      </h1>

      <form
        onSubmit={handleSubmit}
        className='p-10 flex items-center flex-col gap-5'
      >

        <input
          value={habit}
          onChange={(e) => setHabit(e.target.value)}
          className='bg-zinc-600/70 p-4 md:w-1/2 rounded-xl font-medium outline-none'
          placeholder='Add New Habit...'
        />

        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className='bg-stone-600 p-4 md:w-1/2 rounded-xl font-medium outline-none'
          placeholder='Add Notes...'
        />

        <button className='bg-green-500 rounded-2xl p-4 lg:w-1/6 font-semibold text-xl active:scale-95 hover:bg-green-600 transition'>
          Add Habit
        </button>
      </form>

      <HabitCard
        habits={habitDiv}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
    </div>
  );
};

export default Home;

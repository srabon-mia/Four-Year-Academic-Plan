import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import Year from './components/Year';
import Auth from './components/Auth';
import './App.css';

function App() {
  const [plans, setPlans] = useState([]);
  const [user, setUser] = useState(null);
  const years = [1, 2, 3, 4];

  const fetchItems = async () => {
    let {data, error} = await supabase.from('plans').select('*').eq("user_id", user.id).order('created_at', { ascending: true });
    if (error) {
      console.log("Error fetching data:", error);
    } else {
        setPlans(data)
    }
  };

  useEffect(() => {
    if (user) {
      fetchItems();
    }
  }, [user]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  console.log(plans)
  return user ? (
    <div className='min-h-screen bg-[#0f0f0f] p-8'>
      <div className="max-w-5xl mx-auto">
        <div className='flex justify-between items-center mb-8'>
          <h1 className='text-xl font-medium text-[#f0f0f0]'>Four Year Academic Plan</h1>
          <button onClick={() => supabase.auth.signOut()} className='text-sm text-[#888] bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2 hover:text-[#f0f0f0] transition-colors'>Sign Out</button>
        </div>
        <div className='flex flex-col gap-3'>
          {years.map(yearNum => (
            <Year
              key={yearNum}
              yearNumber={yearNum}
              plans={plans.filter(i => i.year === yearNum)}
              fetchItems={fetchItems}
              user={user}
            />
          ))}
        </div>
      </div>
    </div>
  ) : (
    <Auth />
  );
}

export default App
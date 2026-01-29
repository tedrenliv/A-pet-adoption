
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const Volunteer: React.FC = () => {
  const navigate = useNavigate();
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('volunteer_roles')
      .select('*');

    if (error) {
      console.error('Error fetching roles:', error);
    } else {
      setOpportunities(data || []);
    }
    setLoading(false);
  };

  const applyForRole = async (roleId: string, roleTitle: string) => {
    // In a real app, we'd get the user name from auth. For now, we'll use a placeholder.
    const fullName = "Interested Volunteer";

    const { error } = await supabase
      .from('volunteer_applications')
      .insert([
        {
          role_id: roleId,
          full_name: fullName,
          status: 'pending'
        }
      ]);

    if (error) {
      console.error('Error applying:', error);
      alert('Failed to apply. Please try again.');
    } else {
      alert(`Successfully applied for ${roleTitle}!`);
    }
  };

  return (
    <div className="flex-1 pb-24 bg-background-light dark:bg-background-dark">
      <header className="flex items-center p-4 border-b border-gray-100 dark:border-zinc-800 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10">
        <button onClick={() => navigate(-1)} className="p-2 mr-2">
          <span className="material-symbols-outlined text-[#1c140d] dark:text-white">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold text-[#1c140d] dark:text-white">Volunteer Opportunities</h2>
      </header>

      <div className="p-6">
        <div className="bg-primary/10 rounded-2xl p-6 mb-8 text-center border border-primary/20">
          <span className="material-symbols-outlined text-primary text-5xl mb-3">volunteer_activism</span>
          <h3 className="text-xl font-bold text-primary mb-2">Be a Hero!</h3>
          <p className="text-sm text-[#9c7349] dark:text-gray-300">Join our community of volunteers and make a real difference in these animals' lives.</p>
        </div>

        <h4 className="font-bold text-[#1c140d] dark:text-white mb-4">Open Roles</h4>

        {loading ? (
          <div className="flex justify-center p-8 text-primary">
            <span className="material-symbols-outlined animate-spin text-4xl">sync</span>
          </div>
        ) : (
          <div className="space-y-4">
            {opportunities.map((role) => (
              <div key={role.id} className="bg-white dark:bg-zinc-800 p-4 rounded-xl shadow-sm border border-gray-50 dark:border-zinc-700 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-gray-50 dark:bg-zinc-700 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">{role.icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-[#1c140d] dark:text-white">{role.title}</p>
                    <p className="text-xs text-gray-500">{role.time} • {role.location}</p>
                  </div>
                </div>
                <button
                  className="bg-primary text-white px-4 py-2 rounded-lg text-xs font-bold active:scale-95 transition-transform"
                  onClick={() => applyForRole(role.id, role.title)}
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Volunteer;

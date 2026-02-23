import './index.css'; 
import { useState, useMemo } from 'react';
import PieChart from './components/PieChart';
import { plaqueData } from './data/open-plaques-london-2023-11-10-filtered.js';

function App() {
  const [genderFilter, setGenderFilter] = useState('all');

  const chartData = useMemo(() => {
    const filteredPlaques = genderFilter === 'all' 
      ? plaqueData 
      : plaqueData.filter(plaque => plaque.lead_subject_sex === genderFilter);

    const roleCounts = {};
    filteredPlaques.forEach(plaque => {
      let role = plaque.lead_subject_primary_role;
      if (!role) return; 
      
      role = role.charAt(0).toUpperCase() + role.slice(1);
      roleCounts[role] = (roleCounts[role] || 0) + 1;
    });

    const topRoles = Object.entries(roleCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const labels = topRoles.map(item => item[0]); 
    const counts = topRoles.map(item => item[1]); 

    return {
      labels: labels,
      datasets: [
        {
            label: 'Number of Plaques', 
            data: counts,
            backgroundColor: [
              'rgba(255, 99, 132, 0.7)',  
              'rgba(54, 162, 235, 0.7)',  
              'rgba(255, 206, 86, 0.7)',  
              'rgba(75, 192, 192, 0.7)',  
              'rgba(153, 102, 255, 0.7)', 
            ],
            borderWidth: 1,
        },
      ],
    };
  }, [genderFilter]); 

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      
      {/* Header Section */}
      <div className="max-w-3xl w-full px-6 bg-white p-6 rounded-lg shadow-md mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          London Plaques Insight 🔵
        </h1>
        <p className="text-gray-600">
          Explore the top 5 professions of London's historical figures (filterable by gender).
        </p>
      </div>

      {/* Filter Control Section */}
      <div className="max-w-3xl w-full px-6 bg-white p-6 rounded-lg shadow-md mb-8 flex items-center justify-center gap-4">
        <label htmlFor="gender-select" className="font-semibold text-gray-700">
          Filter by Gender:
        </label>
        <select
          id="gender-select"
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value)}
          className="p-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Genders</option>
          <option value="male">Male Only</option>
          <option value="female">Female Only</option>
        </select>
      </div>

      {/* Chart Section */}
      <div className="max-w-3xl w-full px-6 bg-white p-8 rounded-lg shadow-md flex justify-center">
        <div className="w-full max-w-md">
          <PieChart data={chartData} />
        </div>
      </div>

    </div>
  );
}

export default App;
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell 
} from 'recharts';
import { FiUsers, FiBriefcase, FiActivity } from 'react-icons/fi';

const COLORS = ['#6366F1', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#3B82F6'];

const StatCard = ({ title, value, icon, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="stat-card"
  >
    <div className="stat-card-icon">{icon}</div>
    <div className="stat-card-info">
      <h3>{title}</h3>
      <p className="stat-value">{value}</p>
    </div>
  </motion.div>
);

const Dashboard = ({ students }) => {
  const stats = useMemo(() => {
    const total = students.length;
    
    // Group by department
    const deptMap = {};
    let totalAge = 0;

    students.forEach(s => {
      const dept = s.department || s.Department || 'Unknown';
      deptMap[dept] = (deptMap[dept] || 0) + 1;
      totalAge += Number(s.age || s.Age || 0);
    });

    const deptData = Object.keys(deptMap).map(key => ({
      name: key,
      students: deptMap[key]
    }));

    // Age distribution
    const ageGroups = { '18-20': 0, '21-23': 0, '24-26': 0, '27+': 0 };
    students.forEach(s => {
      const age = Number(s.age || s.Age || 0);
      if (age <= 20) ageGroups['18-20']++;
      else if (age <= 23) ageGroups['21-23']++;
      else if (age <= 26) ageGroups['24-26']++;
      else ageGroups['27+']++;
    });

    const ageData = Object.keys(ageGroups).map(key => ({
      name: key,
      value: ageGroups[key]
    }));

    const avgAge = total > 0 ? Math.round(totalAge / total) : 0;

    return { total, depts: Object.keys(deptMap).length, avgAge, deptData, ageData };
  }, [students]);

  return (
    <div className="dashboard-container">
      <div className="stats-grid">
        <StatCard 
          title="Total Students" 
          value={stats.total} 
          icon={<FiUsers />} 
          index={0} 
        />
        <StatCard 
          title="Departments" 
          value={stats.depts} 
          icon={<FiBriefcase />} 
          index={1} 
        />
        <StatCard 
          title="Average Age" 
          value={stats.avgAge} 
          icon={<FiActivity />} 
          index={2} 
        />
      </div>

      <div className="charts-grid">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="chart-card"
        >
          <h3>Students by Department</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.deptData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}/>
                <Legend />
                <Bar dataKey="students" fill="#6366F1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="chart-card"
        >
          <h3>Age Distribution</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.ageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.ageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;

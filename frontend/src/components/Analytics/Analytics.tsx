import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Card from '../Common/Card';
import './Analytics.css';

// Empty data for new users
const taskCompletionData = [
  { day: 'Mon', completed: 0, total: 0 },
  { day: 'Tue', completed: 0, total: 0 },
  { day: 'Wed', completed: 0, total: 0 },
  { day: 'Thu', completed: 0, total: 0 },
  { day: 'Fri', completed: 0, total: 0 },
  { day: 'Sat', completed: 0, total: 0 },
  { day: 'Sun', completed: 0, total: 0 },
];

const habitConsistencyData = [
  { day: 'Mon', consistency: 0 },
  { day: 'Tue', consistency: 0 },
  { day: 'Wed', consistency: 0 },
  { day: 'Thu', consistency: 0 },
  { day: 'Fri', consistency: 0 },
  { day: 'Sat', consistency: 0 },
  { day: 'Sun', consistency: 0 },
];

const categoryData = [
  { name: 'No Data', value: 1 },
];

const COLORS = ['#7d1128', '#C1272D', '#F5E6D3', '#2d2d34'];

export default function Analytics() {
  const totalTasksCompleted = 0;
  const avgCompletion = 0;
  const avgHabitConsistency = 0;

  return (
    <div className="analytics">
      <div className="analytics-header">
        <h2>Analytics & Insights</h2>
        <p className="analytics-subtitle">Track your productivity and progress</p>
      </div>

      <div className="analytics-stats">
        <Card className="stat-card-analytics">
          <div className="stat-label">Tasks Completed</div>
          <div className="stat-value">{totalTasksCompleted}</div>
          <div className="stat-change">Start tracking tasks</div>
        </Card>

        <Card className="stat-card-analytics">
          <div className="stat-label">Completion Rate</div>
          <div className="stat-value">{avgCompletion}%</div>
          <div className="stat-change">No data yet</div>
        </Card>

        <Card className="stat-card-analytics">
          <div className="stat-label">Habit Consistency</div>
          <div className="stat-value">{avgHabitConsistency}%</div>
          <div className="stat-change">No data yet</div>
        </Card>

        <Card className="stat-card-analytics">
          <div className="stat-label">Focus Sessions</div>
          <div className="stat-value">0</div>
          <div className="stat-change">Start focusing</div>
        </Card>
      </div>

      <div className="analytics-empty">
        <Card>
          <div className="empty-analytics-content">
            <h3>No Analytics Data Yet</h3>
            <p>Start using the app to track tasks, habits, and routines. Your analytics and insights will appear here as you build your productivity habits.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
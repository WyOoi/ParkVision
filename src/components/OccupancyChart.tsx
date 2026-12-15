import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

interface DistributionChartProps {
  occupied: number;
  available: number;
}

export const OccupancyDistributionChart: React.FC<DistributionChartProps> = ({
  occupied,
  available,
}) => {
  const data = {
    labels: ['Occupied', 'Available'],
    datasets: [
      {
        data: [occupied, available],
        backgroundColor: ['#D9534F', '#2E8B57'],
        borderColor: ['#FFFFFF', '#FFFFFF'],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '66%',
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          boxWidth: 10,
          boxHeight: 10,
          padding: 14,
          color: '#263238',
          font: { size: 12, family: 'Inter, sans-serif' },
        },
      },
    },
  };

  return (
    <div className="h-56 w-full">
      <Doughnut data={data} options={options} />
    </div>
  );
};

interface HourlyChartProps {
  points: { time: string; occupied: number; available: number }[];
}

export const OccupancyTrendChart: React.FC<HourlyChartProps> = ({ points }) => {
  const data = {
    labels: points.map((p) => p.time),
    datasets: [
      {
        label: 'Occupied',
        data: points.map((p) => p.occupied),
        backgroundColor: '#D9534F',
        borderRadius: 4,
      },
      {
        label: 'Available',
        data: points.map((p) => p.available),
        backgroundColor: '#2E8B57',
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        stacked: true,
        grid: { display: false },
        ticks: { color: '#718096', font: { size: 11 } },
      },
      y: {
        stacked: true,
        beginAtZero: true,
        grid: { color: '#E2E8F0' },
        ticks: { stepSize: 2, color: '#718096', font: { size: 11 } },
      },
    },
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          boxWidth: 10,
          boxHeight: 10,
          padding: 14,
          color: '#263238',
          font: { size: 12, family: 'Inter, sans-serif' },
        },
      },
    },
  };

  return (
    <div className="h-64 w-full">
      <Bar data={data} options={options} />
    </div>
  );
};

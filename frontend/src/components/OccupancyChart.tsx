import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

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

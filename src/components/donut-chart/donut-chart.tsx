import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import 'chart.js/auto';


interface DonutChartProps {
  title: string;
  value:number;
  displayValue:number;
}

const DonutChart: React.FC<DonutChartProps> = ({ title ,value , displayValue }) => {
  const dataValue = value; // Example value, replace with actual data value
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '80%',
    animation: false,
    plugins: {
      legend: {
        display: false,
      },
      outlabels: {
        text: '%l',
        color: 'white',
        backgroundColor: '#4B5563',
        borderColor: '#4B5563',
        borderRadius: 4,
        padding: 2,
        font: {
          size: '14px',
          weight: 'bold',
        },
        lineColor: 'white',
        lineWidth: 2,
      },
    },
  };


  const data = {
    labels: ['One Data Point'],
    datasets: [
      {
        data: [dataValue, 100 - dataValue], // The second value is the remaining percentage
        backgroundColor: [
          `rgba(0, 0, 255, 1) ${dataValue}%, rgba(255, 255, 255, 0) ${dataValue}%`,
          'white',
        ],
        borderWidth: 1, // Add a border to separate the colored area from the white area
      },
    ],
  };

  return (
    <>
      <div className='relative sm:h-24 sm:w-24 lg:h-32 lg:w-32 '>
        <Doughnut data={data} options={options} />
        <div className='absolute inset-0 flex items-center justify-center'>
          <h2 className='text-lg font-bold text-gray-700'>{displayValue}</h2>
        </div>
      </div>
      <div className='mt-2'>
        <p className='text-lg font-bold text-gray-700'>{title}</p>
      </div>
    </>
  );
};

export default DonutChart;

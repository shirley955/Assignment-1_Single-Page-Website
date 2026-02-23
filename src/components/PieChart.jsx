import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';

// Register core components for the pie chart
ChartJS.register(ArcElement, Tooltip, Legend, Title);

export default function PieChart(props) {
    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'right' },
            title: {
                display: true,
                text: 'Top 5 Professions', // 改为全英文
                font: { size: 18 }
            },
        },
    };

    return <Pie data={props.data} options={options} />;
}
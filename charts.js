// ========== Chart.js Defaults ==========
Chart.defaults.font.family = "'Inter', 'PingFang SC', 'Microsoft YaHei', sans-serif";
Chart.defaults.font.size = 10;
Chart.defaults.color = '#7a9abe';
Chart.defaults.plugins.legend.display = false;

// ========== 1. Budget Donut Chart (预算管控) ==========
const budgetCtx = document.getElementById('budgetChart').getContext('2d');
new Chart(budgetCtx, {
    type: 'doughnut',
    data: {
        labels: ['已使用', '剩余'],
        datasets: [{
            data: [96, 4],
            backgroundColor: ['#4a8fd4', '#e0ecf6'],
            borderWidth: 0,
            borderRadius: 2,
        }]
    },
    options: {
        cutout: '75%',
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            tooltip: { enabled: false }
        }
    }
});

// ========== 2. Safety Bar Chart (安全与消防安全) ==========
const safetyCtx = document.getElementById('safetyChart').getContext('2d');
new Chart(safetyCtx, {
    type: 'bar',
    data: {
        labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
        datasets: [{
            data: [8, 5, 12, 6, 3, 7, 9],
            backgroundColor: '#4a8fd4',
            borderRadius: 3,
            barThickness: 12,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                grid: { display: false },
                ticks: { font: { size: 9 }, color: '#7a9abe' }
            },
            y: {
                grid: { color: 'rgba(140, 180, 220, 0.15)' },
                ticks: {
                    font: { size: 9 },
                    color: '#7a9abe',
                    stepSize: 5,
                    beginAtZero: true
                }
            }
        },
        plugins: {
            tooltip: {
                backgroundColor: 'rgba(42, 74, 110, 0.9)',
                titleFont: { size: 11 },
                bodyFont: { size: 11 },
                padding: 8,
                cornerRadius: 6,
            }
        }
    }
});

// ========== 3. Device Bar Chart (设备设施管理) ==========
const deviceCtx = document.getElementById('deviceChart').getContext('2d');
new Chart(deviceCtx, {
    type: 'bar',
    data: {
        labels: ['怀化中环广场', '长沙梅溪湖', '湘潭总部中心', '广场邵阳店', '湘潭广场店A馆', '岳阳东方红'],
        datasets: [{
            data: [293, 284, 215, 172, 153, 131],
            backgroundColor: function (context) {
                const chart = context.chart;
                const { ctx: c, chartArea } = chart;
                if (!chartArea) return '#4a8fd4';
                const gradient = c.createLinearGradient(chartArea.left, 0, chartArea.right, 0);
                gradient.addColorStop(0, '#b8d8f0');
                gradient.addColorStop(1, '#4a8fd4');
                return gradient;
            },
            borderRadius: 4,
            barThickness: 20,
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                grid: { display: false },
                ticks: { font: { size: 9 }, color: '#5a7a9a' }
            },
            x: {
                grid: { color: 'rgba(140, 180, 220, 0.15)' },
                ticks: {
                    font: { size: 9 },
                    color: '#7a9abe',
                    stepSize: 100
                }
            }
        },
        plugins: {
            tooltip: {
                backgroundColor: 'rgba(42, 74, 110, 0.9)',
                cornerRadius: 6,
            }
        }
    }
});

// ========== 4. Repair Cost Chart (维修改造费用) ==========
const repairCtx = document.getElementById('repairChart').getContext('2d');
new Chart(repairCtx, {
    type: 'bar',
    data: {
        labels: ['怀化中环广场', '长沙梅溪湖', '湘潭总部中心'],
        datasets: [
            {
                label: '预算(万元)',
                data: [45, 38, 40],
                backgroundColor: '#4a8fd4',
                borderRadius: 3,
                barThickness: 8,
                categoryPercentage: 0.6,
                barPercentage: 0.8,
            },
            {
                label: '实际(万元)',
                data: [35, 30, 28],
                backgroundColor: '#e8a040',
                borderRadius: 3,
                barThickness: 8,
                categoryPercentage: 0.6,
                barPercentage: 0.8,
            }
        ]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                grid: { display: false },
                ticks: { font: { size: 9 }, color: '#5a7a9a' }
            },
            x: {
                grid: { color: 'rgba(140, 180, 220, 0.15)' },
                ticks: {
                    font: { size: 9 },
                    color: '#7a9abe',
                    stepSize: 10
                }
            }
        }
    }
});

// ========== 5. Environment Donut Chart (环境品质) ==========
const envDonutCtx = document.getElementById('envDonutChart').getContext('2d');
new Chart(envDonutCtx, {
    type: 'doughnut',
    data: {
        labels: ['达标率', '温度率', '其他'],
        datasets: [{
            data: [68.7, 20.3, 11],
            backgroundColor: ['#4a8fd4', '#e8a040', '#e0ecf6'],
            borderWidth: 0,
            borderRadius: 2,
        }]
    },
    options: {
        cutout: '65%',
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            tooltip: {
                backgroundColor: 'rgba(42, 74, 110, 0.9)',
                cornerRadius: 6,
            }
        }
    }
});

// ========== 6. Environment Bar Chart (环境品质) ==========
const envBarCtx = document.getElementById('envBarChart').getContext('2d');
new Chart(envBarCtx, {
    type: 'bar',
    data: {
        labels: ['怀化中环广场', '长沙梅溪湖', '湘潭总部中心', '广场邵阳店', '湘潭广场店A馆', '岳阳东方红'],
        datasets: [
            {
                label: '满足率',
                data: [85, 78, 72, 65, 70, 60],
                backgroundColor: '#4a8fd4',
                borderRadius: 3,
                barThickness: 10,
            },
            {
                label: '满足度',
                data: [80, 70, 68, 62, 65, 55],
                backgroundColor: '#60c4e0',
                borderRadius: 3,
                barThickness: 10,
            }
        ]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                grid: { display: false },
                ticks: { font: { size: 8 }, color: '#5a7a9a' }
            },
            x: {
                grid: { color: 'rgba(140, 180, 220, 0.15)' },
                ticks: {
                    font: { size: 9 },
                    color: '#7a9abe',
                    stepSize: 20,
                    callback: function (value) { return value + '%'; }
                },
                max: 100
            }
        }
    }
});

// ========== Subtle Page Animations ==========
(function runAnimations() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 80 * index);
    });

    // Animate center elements
    const centerEls = document.querySelectorAll('.center-tabs, .stats-bar, .map-container');
    centerEls.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(12px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 200 + 100 * index);
    });
})();

'use client';

import { useMemo } from 'react';
import {
  ArcElement,
  Chart as ChartJS,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, Filler);

const sectorData = {
  name: 'Life Sciences',
  headline: 'Radar des mégatendances 2024',
  description:
    "Analyse synthétique de six mégatendances structurantes pour le secteur des sciences de la vie. Chaque arc représente la maturité relative d'une mégatendance, pondérée par l'intensité des investissements sur ses sous-tendances.",
  megaTrends: [
    {
      name: 'Intelligence amie',
      narrative:
        "Assistants numériques et IA de confiance au service du patient et des soignants.",
      subTrends: [
        {
          name: 'Copilotes cliniques',
          maturity: 0.72,
          startups: 48,
          stage: 'Serie A/B',
          investment: 620,
        },
        {
          name: 'IA empathique patient',
          maturity: 0.64,
          startups: 36,
          stage: 'Seed',
          investment: 280,
        },
        {
          name: 'Agents réglementaires',
          maturity: 0.58,
          startups: 19,
          stage: 'Early stage',
          investment: 140,
        },
      ],
    },
    {
      name: 'Biologie programmable',
      narrative: 'Conception assistée par IA pour la biologie synthétique et les biomatériaux.',
      subTrends: [
        {
          name: 'Foundries biologiques',
          maturity: 0.61,
          startups: 27,
          stage: 'Serie B/C',
          investment: 720,
        },
        {
          name: 'Bio-automatisation',
          maturity: 0.54,
          startups: 33,
          stage: 'Serie A/B',
          investment: 410,
        },
        {
          name: 'Bio-sécurité prédictive',
          maturity: 0.49,
          startups: 22,
          stage: 'Seed',
          investment: 190,
        },
      ],
    },
    {
      name: 'Santé distribuée',
      narrative:
        'Décalage du soin vers le domicile avec monitoring continu et parcours hybrides.',
      subTrends: [
        {
          name: 'Cliniques virtuelles',
          maturity: 0.67,
          startups: 44,
          stage: 'Serie B/C',
          investment: 580,
        },
        {
          name: 'Dispositifs diagnostiques à domicile',
          maturity: 0.62,
          startups: 52,
          stage: 'Serie A/B',
          investment: 460,
        },
        {
          name: 'Coaching thérapeutique',
          maturity: 0.57,
          startups: 39,
          stage: 'Seed',
          investment: 250,
        },
      ],
    },
    {
      name: 'Données souveraines',
      narrative:
        'Gouvernance des données médicales et fiabilité des infrastructures partagées.',
      subTrends: [
        {
          name: 'Data mesh hospitalier',
          maturity: 0.51,
          startups: 24,
          stage: 'Serie A/B',
          investment: 310,
        },
        {
          name: 'Coffres-forts patients',
          maturity: 0.46,
          startups: 28,
          stage: 'Seed',
          investment: 190,
        },
        {
          name: 'Auditabilité IA médicale',
          maturity: 0.42,
          startups: 17,
          stage: 'Early stage',
          investment: 120,
        },
      ],
    },
    {
      name: 'Thérapies adaptatives',
      narrative: 'Traitements personnalisés pilotés par biomarqueurs dynamiques.',
      subTrends: [
        {
          name: 'Génomique temps réel',
          maturity: 0.56,
          startups: 31,
          stage: 'Serie A/B',
          investment: 480,
        },
        {
          name: 'Thérapies digitales prescrites',
          maturity: 0.59,
          startups: 35,
          stage: 'Serie B/C',
          investment: 520,
        },
        {
          name: 'Biomarqueurs écologiques',
          maturity: 0.44,
          startups: 21,
          stage: 'Seed',
          investment: 180,
        },
      ],
    },
    {
      name: 'Chaîne de valeur circulaire',
      narrative:
        'Industrialisation durable et circuits fermés pour la pharma et le medtech.',
      subTrends: [
        {
          name: 'Reconditionnement dispositifs',
          maturity: 0.47,
          startups: 29,
          stage: 'Serie A/B',
          investment: 260,
        },
        {
          name: 'Traçabilité carbone',
          maturity: 0.41,
          startups: 24,
          stage: 'Seed',
          investment: 150,
        },
        {
          name: 'Énergies alternatives site',
          maturity: 0.38,
          startups: 18,
          stage: 'Early stage',
          investment: 110,
        },
      ],
    },
  ],
};

const palette = [
  '#4dd4ac',
  '#ffb74d',
  '#7b9bff',
  '#f28482',
  '#a78bfa',
  '#5cd1ff',
];

const stageMultiplier = {
  'Early stage': 0.8,
  Seed: 0.95,
  'Serie A/B': 1.1,
  'Serie B/C': 1.2,
  'Serie C+': 1.3,
};

const stageLabels = {
  'Early stage': 'Early stage',
  Seed: 'Seed',
  'Serie A/B': 'Série A/B',
  'Serie B/C': 'Série B/C',
  'Serie C+': 'Série C+',
};

const toRGBA = (hex, alpha = 1) => {
  const sanitized = hex.replace('#', '');
  const num = parseInt(sanitized, 16);
  const r = num >> 16;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const lightenHex = (hex, amount = 0.35) => {
  const sanitized = hex.replace('#', '');
  const num = parseInt(sanitized, 16);
  const rBase = num >> 16;
  const gBase = (num >> 8) & 0xff;
  const bBase = num & 0xff;
  const r = Math.min(255, Math.round(rBase + (255 - rBase) * amount));
  const g = Math.min(255, Math.round(gBase + (255 - gBase) * amount));
  const b = Math.min(255, Math.round(bBase + (255 - bBase) * amount));
  return `rgba(${r}, ${g}, ${b}, 0.9)`;
};

function computeTrendSummaries(megaTrends) {
  const processed = megaTrends.map((trend, index) => {
    const subWithWeights = trend.subTrends.map((sub) => {
      const multiplier = stageMultiplier[sub.stage] ?? 1;
      const weight = sub.startups * multiplier + sub.investment * 0.6;
      return {
        ...sub,
        weight,
      };
    });
    const totalWeight = subWithWeights.reduce((acc, cur) => acc + cur.weight, 0);
    const maturityScore =
      totalWeight === 0
        ? 0
        : subWithWeights.reduce((acc, cur) => acc + cur.maturity * cur.weight, 0) /
          totalWeight;

    return {
      ...trend,
      subTrends: subWithWeights,
      totalWeight,
      maturityScore,
      color: palette[index % palette.length],
    };
  });

  const subTrendWeights = processed.flatMap((trend) => trend.subTrends.map((sub) => sub.weight));
  const maxSubWeight = Math.max(...subTrendWeights, 1);

  return {
    processed,
    maxSubWeight,
  };
}

export default function Page() {
  const { processed, maxSubWeight } = useMemo(
    () => computeTrendSummaries(sectorData.megaTrends),
    []
  );

  const data = useMemo(() => {
    return {
      labels: processed.map((trend) => trend.name),
      datasets: [
        {
          label: 'Maturité pondérée',
          data: processed.map((trend) => trend.maturityScore * trend.totalWeight),
          backgroundColor: processed.map((trend) => lightenHex(trend.color, 0.2)),
          borderColor: processed.map((trend) => trend.color),
          borderWidth: 2,
          hoverBorderWidth: 2,
          cutout: '58%',
        },
      ],
    };
  }, [processed]);

  const overlayPlugin = useMemo(
    () => ({
      id: 'subTrendOverlay',
      afterDatasetsDraw(chart) {
        const meta = chart.getDatasetMeta(0);
        if (!meta) return;
        const arcs = meta.data;
        if (!arcs || !arcs.length) return;
        const {
          ctx,
          chartArea: { top },
        } = chart;

        ctx.save();
        ctx.translate(0, 6);
        ctx.setLineDash([4, 6]);
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';

        const steps = 4;
        for (let i = 1; i <= steps; i += 1) {
          const arcElement = arcs[0];
          const radius =
            arcElement.innerRadius + ((arcElement.outerRadius - arcElement.innerRadius) * i) / (steps + 1);
          ctx.beginPath();
          ctx.arc(arcElement.x, arcElement.y, radius, -Math.PI, 0);
          ctx.stroke();
        }

        ctx.setLineDash([]);

        processed.forEach((trend, index) => {
          const arc = arcs[index];
          if (!arc) return;
          const { startAngle, endAngle, innerRadius, outerRadius } = arc;
          const centerX = arc.x;
          const centerY = arc.y;

          trend.subTrends.forEach((sub, subIndex) => {
            const angleRatio = (subIndex + 1) / (trend.subTrends.length + 1);
            const angle = startAngle + (endAngle - startAngle) * angleRatio;
            const radius = innerRadius + (outerRadius - innerRadius) * (0.2 + sub.maturity * 0.75);
            const bubble = 8 + (sub.weight / maxSubWeight) * 20;

            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;

            const gradient = ctx.createRadialGradient(x, y, 0, x, y, bubble);
            gradient.addColorStop(0, lightenHex(trend.color, 0.05));
            gradient.addColorStop(1, toRGBA(trend.color, 0.35));

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, bubble, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = 'rgba(255,255,255,0.78)';
            ctx.font = '500 12px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sub.name, x, y);
          });
        });

        ctx.restore();

        // labels for grid
        ctx.save();
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.font = '400 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';

        const anchor = arcs[0];
        if (anchor) {
          const radiusSpan = anchor.outerRadius - anchor.innerRadius;
          for (let i = 0; i <= 4; i += 1) {
            const progress = i / 4;
            const labelRadius = anchor.innerRadius + radiusSpan * (0.2 + progress * 0.75);
            const lx = anchor.x;
            const ly = anchor.y - labelRadius;
            const maturityValue = Math.round((progress) * 100);
            ctx.fillText(`${maturityValue}%`, lx, ly - 8);
          }
        }
        ctx.restore();
      },
    }),
    [processed, maxSubWeight]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      rotation: -90,
      circumference: 180,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(15, 20, 30, 0.85)',
          borderColor: 'rgba(255,255,255,0.08)',
          borderWidth: 1,
          padding: 12,
          bodyColor: '#f7f8fc',
          titleColor: '#a5b4d4',
          callbacks: {
            label(context) {
              const trend = processed[context.dataIndex];
              const maturity = Math.round(trend.maturityScore * 100);
              const intensity = Math.round(trend.totalWeight);
              return [`Maturité pondérée : ${maturity}%`, `Intensité investissement : ${intensity}`];
            },
          },
        },
      },
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 1400,
        easing: 'easeOutQuart',
      },
      layout: {
        padding: {
          top: 30,
          bottom: 14,
          left: 12,
          right: 12,
        },
      },
    }),
    [processed]
  );

  return (
    <main>
      <div className="chart-card">
        <div className="section-header">
          <div>
            <h1>{sectorData.headline}</h1>
            <span>{sectorData.name}</span>
          </div>
          <p>{sectorData.description}</p>
        </div>
        <div style={{ marginTop: '36px', minHeight: '420px', position: 'relative' }}>
          <Doughnut data={data} options={options} plugins={[overlayPlugin]} />
        </div>
        <div className="legend-grid">
          {processed.map((trend) => (
            <div className="legend-card" key={trend.name}>
              <strong style={{ color: trend.color }}>{trend.name}</strong>
              <span>{trend.narrative}</span>
              <div
                style={{
                  marginTop: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>Maturité pondérée</span>
                <span style={{ color: trend.color }}>{Math.round(trend.maturityScore * 100)}%</span>
              </div>
              <div
                style={{
                  marginTop: '6px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>Intensité investissement</span>
                <span>{Math.round(trend.totalWeight)}</span>
              </div>
              <div className="legend-pills">
                {trend.subTrends.map((sub) => (
                  <span className="legend-pill" key={sub.name} style={{ color: trend.color }}>
                    {sub.name} · {stageLabels[sub.stage]}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

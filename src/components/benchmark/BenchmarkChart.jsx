"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

const ALGORITHM_LINES = [
    {
        dataKey: "selection",
        name: "Selection Sort",
        stroke: "#3b82f6",
    },
    {
        dataKey: "quick",
        name: "Quick Sort",
        stroke: "#22c55e",
    },
];

function formatWaktu(value) {
    return `${Number(value).toFixed(4)} ms`;
}

function CustomTooltip({ active, payload, label }) {
    if (!active || !payload || payload.length === 0) {
        return null;
    }

    return (
        <div className="rounded-lg border border-zinc-700 bg-zinc-900 p-3 shadow-lg">
            <p className="mb-2 text-sm font-medium text-white">
                Ukuran data: {label} film
            </p>

            {payload.map((item) => (
                <div
                    key={item.dataKey}
                    className="flex items-center justify-between gap-4 text-sm"
                >
                    <span style={{ color: item.color }}>
                        {item.name}
                    </span>

                    <span className="font-medium text-white">
                        {formatWaktu(item.value)}
                    </span>
                </div>
            ))}
        </div>
    );
}

export default function BenchmarkChart({ data = [], kasus = "average" }) {
    const chartData = data.filter((item) => item.kasus === kasus).map((item) => ({
            ukuran: item.ukuran,
            selection: item.selection.waktuMs,
            quick: item.quick.waktuMs,
        }));

    const namaKasus = {
        best: "Best Case",
        average: "Average Case",
        worst: "Worst Case",
    };

    if (chartData.length === 0) {
        return (
            <div className="rounded-xl border border-zinc-800 p-8 text-center">
                <p className="text-sm text-zinc-400">
                    Belum ada data benchmark untuk ditampilkan.
                </p>
            </div>
        );
    }

    return (
        <section className="rounded-xl border border-zinc-800 p-5">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-white">
                    Grafik Waktu Eksekusi
                </h2>

                <p className="mt-1 text-sm text-zinc-400">
                    Perbandingan performa Selection Sort dan Quick Sort
                    pada {namaKasus[kasus] || kasus}.
                </p>
            </div>

            <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={chartData}
                        margin={{
                            top: 10,
                            right: 20,
                            left: 10,
                            bottom: 10,
                        }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#3f3f46"
                        />

                        <XAxis
                            dataKey="ukuran"
                            stroke="#a1a1aa"
                            tick={{ fill: "#a1a1aa", fontSize: 12 }}
                            tickLine={false}
                            axisLine={{ stroke: "#52525b" }}
                            label={{
                                value: "Jumlah Data (n)",
                                position: "insideBottom",
                                offset: -5,
                                fill: "#a1a1aa",
                                fontSize: 12,
                            }}
                        />

                        <YAxis
                            stroke="#a1a1aa"
                            tick={{ fill: "#a1a1aa", fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${value.toFixed(2)}`}
                            width={65}
                            label={{
                                value: "Waktu (ms)",
                                angle: -90,
                                position: "insideLeft",
                                fill: "#a1a1aa",
                                fontSize: 12,
                            }}
                        />

                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ stroke: "#71717a", strokeDasharray: "4 4" }}
                        />

                        <Legend
                            verticalAlign="top"
                            align="right"
                            wrapperStyle={{
                                paddingBottom: "20px",
                                fontSize: "12px",
                            }}
                        />

                        {ALGORITHM_LINES.map((algorithm) => (
                            <Line
                                key={algorithm.dataKey}
                                type="monotone"
                                dataKey={algorithm.dataKey}
                                name={algorithm.name}
                                stroke={algorithm.stroke}
                                strokeWidth={2}
                                dot={{
                                    r: 4,
                                    fill: algorithm.stroke,
                                    strokeWidth: 0,
                                }}
                                activeDot={{ r: 6 }}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <p className="mt-3 text-xs text-zinc-500">
                Waktu eksekusi ditampilkan dalam milidetik (ms),
                menggunakan median hasil pengukuran benchmark.
            </p>
        </section>
    );
}

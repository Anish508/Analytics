"use client";

import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  RadialBarChart,
  RadialBar,
  Legend,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";

export default function AnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://placementpro.elitevoyagez.com/api/openapi.php")
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setData(res);
        }
      });
  }, []);

  if (!data) return <div className="p-10">Loading...</div>;

  const placementData = [
    { name: "Placed", value: data.placedStudents },
    { name: "Unplaced", value: data.unplacedStudents },
  ];

  const packageData = [
    { name: "Highest", value: data.highestPackage },
    { name: "Average", value: data.averagePackage },
  ];

  const studentData = [
    { name: "Students", total: data.totalStudents },
    { name: "Placed", total: data.placedStudents },
    { name: "Unplaced", total: data.unplacedStudents },
  ];

  const driveAppData = [
    { name: "Drives", value: data.activeDrives },
    { name: "Applications", value: data.applications },
  ];

  const radialData = [
    {
      name: "Placement %",
      value: data.placementPercentage,
      fill: "#3b82f6",
    },
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  return (
    <div className="p-8 space-y-10">
      <h1 className="text-3xl font-bold text-center">
        Placement Analytics Dashboard
      </h1>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: "Active Drives", value: data.activeDrives },
          { label: "Applications", value: data.applications },
          { label: "Total Students", value: data.totalStudents },
          { label: "Placement %", value: data.placementPercentage + "%" },
        ].map((item, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <p className="text-muted-foreground">{item.label}</p>
              <h2 className="text-2xl font-bold">{item.value}</h2>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Donut */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">
              Placement Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={placementData}
                  innerRadius={70}
                  outerRadius={110}
                  dataKey="value"
                  label
                >
                  {placementData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Radial */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">Placement Percentage</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadialBarChart
                innerRadius="60%"
                outerRadius="90%"
                data={radialData}
                startAngle={90}
                endAngle={-270}
              >
                <RadialBar minAngle={15} background clockWise dataKey="value" />
                <Legend />
                <Tooltip />
              </RadialBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">
              Package Statistics (LPA)
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={packageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">
              Drives vs Applications
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={driveAppData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#22c55e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Student Breakdown */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Student Breakdown</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={studentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#f59e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

import { Paper } from "@mui/material";
import React from "react";
import Plot from "react-plotly.js";

export default function BurnChart() {
  return (
    <Paper>
    <Plot 
      data={[
        {
          x: [1, 2, 3, 20],
          y: [2, 6, 3, 10],
          type: "scatter",
          mode: "lines+markers",
          marker: { color: "red" },
        }
      ]}
      layout={{ width: 1020, height: 500, title: 'Burn Chart' }}
    />
    </Paper>
  );
}

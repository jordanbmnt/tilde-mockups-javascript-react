import { Paper } from "@mui/material";
import React from "react";
import Plot from "react-plotly.js";

export default function BurnChart() {
  return (
    <Paper
      sx={{
        backgroundColor: "#324361",
        borderRadius: '10px',
        padding: '10px'
      }}
    >
      <Plot
        data={[
          {
            x: [1, 2, 3, 20],
            y: [2, 6, 3, 10],
            type: "scatter",
            mode: "lines+markers",
            marker: { color: "red" },
            line: { color: "white" },
          },
        ]}
        layout={{
          width: 1250,
          height: 500,
          title: "Burn Chart",
          plot_bgcolor: "#324361",
          paper_bgcolor: "#324361",
          font: {
            color: "white",
          },
          xaxis: { color: "white" },
          yaxis: { color: "white" },
        }}
      />
    </Paper>
  );
}

import {
  ComposedChart,
  Line,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { CURVE_POINTS } from "../data/mockData";

export default function CurveChart() {
  return (
    <ResponsiveContainer width="100%" height={230}>
      <ComposedChart data={CURVE_POINTS} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
        <CartesianGrid stroke="#1D283F" vertical={false} />
        <XAxis
          dataKey="tenor"
          tick={{ fill: "#8793AD", fontFamily: "IBM Plex Mono", fontSize: 10.5 }}
          axisLine={{ stroke: "#1D283F" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#8793AD", fontFamily: "IBM Plex Mono", fontSize: 10.5 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${v}%`}
          domain={["dataMin - 0.2", "dataMax + 0.2"]}
        />
        <Line
          type="monotone"
          dataKey="yield"
          stroke="#D4A03C"
          strokeWidth={2.2}
          dot={false}
          name="NSS fitted curve"
        />
        <Scatter dataKey="flagYield" fill="#0B1220" stroke="#D4693C" strokeWidth={2} r={5.5} name="Flagged bonds" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

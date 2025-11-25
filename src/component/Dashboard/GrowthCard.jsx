// ============================================================================
// Growth Chart Card Component
// ============================================================================

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import {
  Card,
  CardHeader,
  CardTitle,
  Select,
  ChartArea,
  InfoGrid,
  InfoCard
} from './styles';

export const GrowthCard = ({ data }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Growth</CardTitle>
        <Select>
          <option>Yearly</option>
        </Select>
      </CardHeader>
      <ChartArea>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#90ee90" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#90ee90" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="0" stroke="#e0e0e0" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#999', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#999', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '12px'
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#90ee90"
              strokeWidth={3}
              strokeDasharray="8 8"
              fillOpacity={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartArea>
      <InfoGrid>
        <InfoCard>
          <h4>Top month</h4>
          <div className="value">November</div>
          <div className="subtext">2019</div>
        </InfoCard>
        <InfoCard>
          <h4>Top year</h4>
          <div className="value">2023</div>
          <div className="subtext">96K sold so far</div>
        </InfoCard>
        <InfoCard>
          <h4>Top buyer</h4>
          <div className="value">Maggie</div>
          <div className="subtext">Oasis Organic</div>
        </InfoCard>
      </InfoGrid>
    </Card>
  );
};

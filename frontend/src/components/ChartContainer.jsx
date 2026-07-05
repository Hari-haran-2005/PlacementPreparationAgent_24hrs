import React from 'react';
import Card from './Card';

export default function ChartContainer({
  title,
  subtitle,
  height = 300,
  children,
  className = '',
  actions
}) {
  return (
    <Card 
      title={title} 
      subtitle={subtitle} 
      className={className}
      actions={actions}
      bodyClassName="p-0 pt-4"
    >
      <div style={{ width: '100%', height: height }} className="relative pr-4">
        {children}
      </div>
    </Card>
  );
}

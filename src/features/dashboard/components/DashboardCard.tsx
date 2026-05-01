import { Card } from '@/shared/components/Card';

type DashboardCardProps = {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  description?: string;
};

export function DashboardCard({ title, value, icon, description }: DashboardCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          {description && (
            <p className="text-xs text-muted-foreground mt-2">{description}</p>
          )}
        </div>
        {icon && <div className="text-primary">{icon}</div>}
      </div>
    </Card>
  );
}


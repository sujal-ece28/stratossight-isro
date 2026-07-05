import { cn } from '@/utils';

interface TableProps<T> {
  columns: { key: keyof T | string; label: string; render?: (row: T) => React.ReactNode; className?: string }[];
  data: T[];
  className?: string;
  onRowClick?: (row: T) => void;
}

export function Table<T extends Record<string, unknown>>({ columns, data, className, onRowClick }: TableProps<T>) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[rgba(0,200,255,0.12)]">
            {columns.map(col => (
              <th key={String(col.key)} className={cn('text-left py-3 px-4 text-[#7ba3c8] font-medium text-xs uppercase tracking-wider', col.className)}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              onClick={() => onRowClick?.(row)}
              className={cn(
                'border-b border-[rgba(0,200,255,0.06)] transition-colors duration-150',
                onRowClick && 'cursor-pointer hover:bg-[rgba(0,200,255,0.04)]'
              )}
            >
              {columns.map(col => (
                <td key={String(col.key)} className={cn('py-3 px-4 text-[#e8f4ff]', col.className)}>
                  {col.render ? col.render(row) : String(row[col.key as keyof T] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

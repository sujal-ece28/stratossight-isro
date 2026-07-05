import { cn } from '@/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  className?: string;
}

const variants = {
  default: 'bg-[rgba(0,200,255,0.1)] text-[#00c8ff] border-[rgba(0,200,255,0.2)]',
  success: 'bg-[rgba(0,229,160,0.1)] text-[#00e5a0] border-[rgba(0,229,160,0.2)]',
  warning: 'bg-[rgba(255,184,0,0.1)] text-[#ffb800] border-[rgba(255,184,0,0.2)]',
  danger: 'bg-[rgba(255,71,87,0.1)] text-[#ff4757] border-[rgba(255,71,87,0.2)]',
  info: 'bg-[rgba(0,102,255,0.1)] text-[#6699ff] border-[rgba(0,102,255,0.2)]',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border', variants[variant], className)}>
      {children}
    </span>
  );
}

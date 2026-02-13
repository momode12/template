interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export const Divider = ({ orientation = 'horizontal', className = '' }: DividerProps) => {
  return (
    <div
      className={`bg-gray-200 ${
        orientation === 'horizontal' ? 'w-full h-px' : 'w-px h-full'
      } ${className}`}
    />
  );
};
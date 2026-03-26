import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        style: {
          background: 'var(--maradi-ivory)',
          color: 'var(--maradi-charcoal)',
          border: '1px solid var(--maradi-cream-dark)',
          fontFamily: "'Jost', sans-serif",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };

import { ThemeToggle } from '@/components/theme-toggle';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grao min-h-screen flex items-center justify-center px-4 relative bg-aveia dark:bg-folha-escuro">
      <div className="absolute top-5 right-5">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="selo-carimbo w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-folha dark:bg-papaia text-aveia dark:text-folha-escuro font-display font-semibold text-xl">
            N
          </div>
          <h1 className="font-display text-2xl font-medium text-casca dark:text-aveia">
            NutriShare
          </h1>
          <p className="text-sm text-casca/60 dark:text-aveia/60 mt-1">
            Contra o desperdício, a favor de quem precisa
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}

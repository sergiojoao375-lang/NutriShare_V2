export default function ConfirmaEmailPage() {
  return (
    <div className="bg-white/70 dark:bg-white/5 backdrop-blur-sm rounded-3xl shadow-sm border border-folha/10 dark:border-aveia/10 p-7 text-center">
      <p className="text-3xl mb-3">📬</p>
      <h2 className="font-display text-xl font-medium text-casca dark:text-aveia mb-2">
        Confirma o teu email
      </h2>
      <p className="text-sm text-casca/60 dark:text-aveia/60">
        Enviámos um link de confirmação para o teu email. Clica nele para
        ativares a tua conta e poderes entrar.
      </p>
    </div>
  );
}

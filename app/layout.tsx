import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "УтроБезТумана — Новогодний калькулятор и таймер выветривания алкоголя 2027",
  description: "Точный расчёт времени выведения алкоголя из организма с живым таймером и напоминанием в календарь. Соберите напитки с праздничного стола в 1 клик.",
  verification: {
    yandex: "b3476d4c8e025420",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col bg-[#070d14] text-slate-100 antialiased">
        <header className="border-b border-emerald-900/50 bg-[#0b1521]/80 backdrop-blur sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            <Link href="/" className="font-bold text-lg tracking-tight text-emerald-400 flex items-center gap-2">
              <span>🎄 УтроБезТумана</span>
            </Link>
            <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
              С Новым 2027 годом!
            </span>
          </div>
        </header>

        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500 px-4">
          УтроБезТумана — справочный новогодний навигатор. Никогда не садитесь за руль при малейшем сомнении.
        </footer>
      </body>
    </html>
  );
}

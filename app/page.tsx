import SoberCalc from "./components/SoberCalc";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="bg-[#0b1521] border border-emerald-900/50 rounded-2xl p-5 sm:p-8 space-y-6 shadow-2xl">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            ✨ Новогодний навигатор безопасности 2027
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Через сколько можно за руль после застолья?
          </h1>
          <p className="text-sm text-slate-400">
            Отметьте напитки со стола, укажите ваш вес и время начала праздника — калькулятор запустит обратный таймер и покажет точный час полного выведения.
          </p>
        </div>

        <SoberCalc />
      </section>

      <section className="bg-rose-950/25 border border-rose-500/30 rounded-2xl p-5 text-xs sm:text-sm text-rose-200/90 space-y-1.5">
        <div className="font-bold text-rose-300">⚠️ Важное предупреждение для водителей</div>
        <p>
          Расчёт по формуле Видмарка носит ориентировочный справочный характер. Скорость выведения зависит от обмена веществ, сна и здоровья. В России допустимый порог составляет 0,16 мг/л в выдыхаемом воздухе — перед выездом всегда проверяйтесь личным алкотестером или закажите такси.
        </p>
      </section>
    </div>
  );
}

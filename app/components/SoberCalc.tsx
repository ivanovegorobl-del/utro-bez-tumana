"use client";
import { useState, useEffect } from "react";
import { MENU, getFunnyStage } from "../utils/calc";

export default function SoberCalc() {
  const [gender, setGender] = useState<"m" | "f">("m");
  const [weight, setWeight] = useState(78);
  const [stomach, setStomach] = useState<"full" | "empty">("full");
  const [counts, setCounts] = useState<Record<string, number>>({ champagne: 2 });
  const [startTime, setStartTime] = useState("");
  const [nowMs, setNowMs] = useState(Date.now());

  useEffect(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    setStartTime(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`);
    const t = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const changeCount = (id: string, delta: number) => {
    setCounts((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + delta) }));
  };

  let pureGrams = 0;
  MENU.forEach((item) => {
    pureGrams += (counts[item.id] || 0) * item.ml * (item.abv / 100) * 0.789;
  });

  const absorption = stomach === "full" ? 0.85 : 0.95;
  const r = gender === "m" ? 0.7 : 0.6;
  const rate = gender === "m" ? 0.12 : 0.095;

  const peakPromille = pureGrams > 0 ? (pureGrams * absorption) / (weight * r) : 0;
  const totalMs = peakPromille > 0 ? Math.round((peakPromille / rate) * 3600 * 1000) : 0;

  const startMs = startTime ? new Date(startTime).getTime() : nowMs;
  const readyMs = startMs + totalMs;
  const readyDate = new Date(readyMs);

  const leftMs = Math.max(0, readyMs - nowMs);
  const leftH = Math.floor(leftMs / 3600000);
  const leftM = Math.floor((leftMs % 3600000) / 60000);
  const leftS = Math.floor((leftMs % 60000) / 1000);

  const stage = getFunnyStage(peakPromille);
  const barPercent = Math.min(100, Math.round((peakPromille / 2.8) * 100));

  const formatReady = () => {
    if (pureGrams === 0) return "Можно за руль сейчас";
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${pad(readyDate.getDate())}.${pad(readyDate.getMonth() + 1)} в ${pad(readyDate.getHours())}:${pad(readyDate.getMinutes())}`;
  };

  const openCal = () => {
    const pad = (n: number) => String(n).padStart(2, "0");
    const fmt = (d: Date) =>
      `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
    const end = new Date(readyMs + 15 * 60000);
    const title = encodeURIComponent("Проверка перед выездом (УтроБезТумана)");
    const calUrl = "https://google.com";
    window.open(`${calUrl}&text=${title}&dates=${fmt(readyDate)}/${fmt(end)}`, "_blank");
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 space-y-2">
          <div className="text-xs text-slate-400">Ваш пол</div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setGender("m")} className={`py-2 rounded-lg text-xs font-semibold border transition ${gender === "m" ? "bg-emerald-500/20 border-emerald-500 text-emerald-300" : "border-slate-800 text-slate-400"}`}>
              👨 Мужчина
            </button>
            <button onClick={() => setGender("f")} className={`py-2 rounded-lg text-xs font-semibold border transition ${gender === "f" ? "bg-emerald-500/20 border-emerald-500 text-emerald-300" : "border-slate-800 text-slate-400"}`}>
              👩 Женщина
            </button>
          </div>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Ваш вес</span>
            <span className="font-bold text-amber-300">{weight} кг</span>
          </div>
          <input type="range" min={45} max={140} value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full accent-emerald-500" />
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 space-y-2">
          <div className="text-xs text-slate-400">Закуска за столом</div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setStomach("full")} className={`py-2 rounded-lg text-xs font-semibold border transition ${stomach === "full" ? "bg-amber-500/20 border-amber-500 text-amber-300" : "border-slate-800 text-slate-400"}`}>
              🥗 Оливье и горячее
            </button>
            <button onClick={() => setStomach("empty")} className={`py-2 rounded-lg text-xs font-semibold border transition ${stomach === "empty" ? "bg-rose-500/20 border-rose-500 text-rose-300" : "border-slate-800 text-slate-400"}`}>
              ⚡ Натощак
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-300">❄️ Соберите напитки с праздничного стола:</span>
          <button onClick={() => setCounts({})} className="text-xs text-slate-400 hover:text-rose-400 transition">Очистить всё</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {MENU.map((item) => {
            const qty = counts[item.id] || 0;
            return (
              <div key={item.id} className={`flex items-center justify-between p-3 rounded-xl border transition ${qty > 0 ? "bg-emerald-950/30 border-emerald-500/40" : "bg-slate-950/60 border-slate-800"}`}>
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="text-sm font-medium text-slate-100">{item.name}</div>
                    <div className="text-xs text-slate-400">{item.ml} мл • {item.abv}%</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => changeCount(item.id, -1)} className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold">−</button>
                  <span className="w-6 text-center font-bold text-sm text-amber-300">{qty}</span>
                  <button onClick={() => changeCount(item.id, 1)} className="w-8 h-8 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold">+</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="text-xs text-slate-400">🕒 Когда начали застолье:</span>
        <input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100" />
      </div>

      <div className="bg-gradient-to-br from-emerald-950/60 via-slate-900 to-amber-950/40 border border-emerald-500/40 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-400">Новогодний градусник состояния:</span>
            <span className={`text-sm font-bold ${stage.text}`}>{stage.label}</span>
          </div>
          <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-300 ${stage.color}`} style={{ width: `${barPercent}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>🥒 Огурчик</span>
            <span>✨ Мандарин</span>
            <span>🕺 Танцор</span>
            <span>🛸 Космонавт</span>
          </div>
          <p className="text-xs text-slate-300 pt-0.5">{stage.desc}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800/80">
            <div className="text-xs text-slate-400">Пик промилле</div>
            <div className="text-xl font-extrabold text-amber-300 mt-1">{peakPromille.toFixed(2)} ‰</div>
          </div>
          <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800/80">
            <div className="text-xs text-slate-400">Полное выведение</div>
            <div className="text-xl font-extrabold text-emerald-400 mt-1">{formatReady()}</div>
          </div>
          <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800/80">
            <div className="text-xs text-slate-400">Живой таймер ожидания</div>
            <div className="text-xl font-extrabold text-white mt-1 font-mono">
              {leftMs > 0 ? `${leftH}ч ${leftM}м ${leftS}с` : "00ч 00м 00с"}
            </div>
          </div>
        </div>

        {pureGrams > 0 && (
          <button onClick={openCal} className="w-full py-3.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm sm:text-base transition shadow-lg">
            🔔 Поставить напоминание в Google Календарь на {formatReady()}
          </button>
        )}
      </div>
    </div>
  );
}

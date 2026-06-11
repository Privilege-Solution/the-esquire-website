"use client";
import { useState, useEffect } from "react";
import { X, Check } from "lucide-react";
import { useBooking } from "./BookingContext";
import { Button } from "@/components/core/Button";
import { Tag } from "@/components/core/Tag";
import { Input } from "@/components/forms/Input";
import { Textarea } from "@/components/forms/Textarea";
import { services, bookingTimes, type Service } from "@/lib/data";
import styles from "./BookingModal.module.css";
import clsx from "clsx";

const DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function buildCalendar(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  return { first, days };
}

export function BookingModal() {
  const { open, closeBooking, preselectedServiceId } = useBooking();
  const [step, setStep] = useState(1);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Service | null>(null);
  const [calYear, setCalYear] = useState(() => new Date().getFullYear());
  const [calMonth, setCalMonth] = useState(() => new Date().getMonth());
  const [selDay, setSelDay] = useState<number | null>(null);
  const [selTime, setSelTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", unit: "", phone: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open && preselectedServiceId) {
      const svc = services.find(s => s.id === preselectedServiceId);
      if (svc) { setSelected(svc); setStep(2); }
    }
    if (!open) { setStep(1); setSelected(null); setSelDay(null); setSelTime(null); setForm({ name:"",unit:"",phone:"",notes:"" }); setSubmitted(false); }
  }, [open, preselectedServiceId]);

  if (!open) return null;

  const cats = ["All", ...Array.from(new Set(services.map(s => s.category)))];
  const filtered = filter === "All" ? services : services.filter(s => s.category === filter);
  const { first, days } = buildCalendar(calYear, calMonth);
  const today = new Date();

  const canNext = step === 1 ? !!selected : step === 2 ? !!selDay && !!selTime : step === 3 ? !!form.name && !!form.unit && !!form.phone : false;

  const handleSubmit = () => {
    setSubmitted(true);
    setStep(4);
  };

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && closeBooking()}>
      <div className={styles.panel}>
        <div className={styles.head}>
          <h2 className={styles.headTitle}>
            {step === 4 ? "Booking received" : "Book a service"}
          </h2>
          <button className={styles.closeBtn} onClick={closeBooking} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {step < 4 && (
          <div className={styles.progress}>
            {[1,2,3,4].map(n => (
              <div key={n} className={clsx(styles.dot, n <= step && styles.dotActive)} />
            ))}
          </div>
        )}

        <div className={styles.body}>
          {/* Step 1 — Choose service */}
          {step === 1 && (
            <div>
              <p className={styles.stepTitle}>Choose a service</p>
              <div className={styles.cats}>
                {cats.map(c => <Tag key={c} selected={filter===c} onClick={() => setFilter(c)}>{c}</Tag>)}
              </div>
              <div className={styles.serviceGrid}>
                {filtered.map(s => (
                  <button key={s.id} className={clsx(styles.serviceItem, selected?.id===s.id && styles.serviceItemActive)} onClick={() => setSelected(s)}>
                    <span className={styles.serviceItemName}>{s.name}</span>
                    <span className={styles.serviceItemPrice}>{s.price} · {s.duration}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 — Date & time */}
          {step === 2 && (
            <div>
              <p className={styles.stepTitle}>Choose a date & time</p>
              <div className={styles.calHeader}>
                <button onClick={() => { if (calMonth === 0) { setCalMonth(11); setCalYear(y=>y-1); } else setCalMonth(m=>m-1); }} style={{background:"none",border:"none",cursor:"pointer",color:"var(--text-muted)",fontSize:"18px"}}>‹</button>
                <span className={styles.calTitle}>{MONTHS[calMonth]} {calYear}</span>
                <button onClick={() => { if (calMonth === 11) { setCalMonth(0); setCalYear(y=>y+1); } else setCalMonth(m=>m+1); }} style={{background:"none",border:"none",cursor:"pointer",color:"var(--text-muted)",fontSize:"18px"}}>›</button>
              </div>
              <div className={styles.calGrid}>
                {DAYS.map(d => <div key={d} className={styles.calDayHead}>{d}</div>)}
                {Array.from({length: first}).map((_,i) => <div key={`e${i}`} />)}
                {Array.from({length: days}).map((_,i) => {
                  const d = i+1;
                  const isPast = new Date(calYear,calMonth,d) < new Date(today.getFullYear(),today.getMonth(),today.getDate());
                  return (
                    <button key={d} onClick={() => !isPast && setSelDay(d)}
                      className={clsx(styles.calDay, selDay===d && styles.calDayActive, isPast && styles.calDayDisabled)}>
                      {d}
                    </button>
                  );
                })}
              </div>
              {selDay && (
                <>
                  <p style={{fontSize:13,color:"var(--text-muted)",marginBottom:10}}>Available times</p>
                  <div className={styles.timeGrid}>
                    {bookingTimes.map(t => (
                      <button key={t} className={clsx(styles.timeSlot, selTime===t && styles.timeSlotActive)} onClick={() => setSelTime(t)}>{t}</button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Step 3 — Details */}
          {step === 3 && (
            <div>
              <p className={styles.stepTitle}>Your details</p>
              <div className={styles.form}>
                <Input label="Full name" required value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} placeholder="Khun Anan P." />
                <Input label="Unit / Address" required value={form.unit} onChange={e => setForm(f=>({...f,unit:e.target.value}))} placeholder="Phase 2, Unit 14B" />
                <Input label="Phone number" required type="tel" value={form.phone} onChange={e => setForm(f=>({...f,phone:e.target.value}))} placeholder="+66 81 000 0000" />
                <Textarea label="Notes (optional)" rows={3} value={form.notes} onChange={e => setForm(f=>({...f,notes:e.target.value}))} placeholder="Any access instructions or special requests…" />
              </div>
            </div>
          )}

          {/* Step 4 — Confirmation */}
          {step === 4 && (
            <div className={styles.confirm}>
              <div className={styles.checkCircle}><Check size={28} strokeWidth={1.5} /></div>
              <h3 className={styles.confirmTitle}>We have your request</h3>
              <p className={styles.confirmSub}>We'll confirm your booking within the hour and send details to your phone.</p>
              <div className={styles.summaryBox}>
                <div className={styles.summaryRow}><span className={styles.summaryLabel}>Service</span><span className={styles.summaryVal}>{selected?.name}</span></div>
                <div className={styles.summaryRow}><span className={styles.summaryLabel}>Date</span><span className={styles.summaryVal}>{selDay ? `${MONTHS[calMonth]} ${selDay}, ${calYear}` : "—"}</span></div>
                <div className={styles.summaryRow}><span className={styles.summaryLabel}>Time</span><span className={styles.summaryVal}>{selTime ?? "—"}</span></div>
                <div className={styles.summaryRow}><span className={styles.summaryLabel}>Name</span><span className={styles.summaryVal}>{form.name}</span></div>
              </div>
              <Button fullWidth onClick={closeBooking}>Done</Button>
            </div>
          )}

          {step < 4 && (
            <div className={styles.navRow}>
              {step > 1
                ? <Button variant="ghost" onClick={() => setStep(s=>s-1)}>Back</Button>
                : <span />}
              {step < 3
                ? <Button disabled={!canNext} onClick={() => setStep(s=>s+1)}>Continue</Button>
                : <Button disabled={!canNext} onClick={handleSubmit}>Confirm booking</Button>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

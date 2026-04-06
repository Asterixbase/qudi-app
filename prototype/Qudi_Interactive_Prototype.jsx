import { useState, useEffect } from "react";

const COLORS = {
  ink: "#1A1208", cream: "#F7F2E8", gold: "#EBA020", goldText: "#B8860B", white: "#FFFFFF",
  card: "#EDE6D6", border: "#E0DBC4", muted: "#6B5A3A", hint: "#8A7A50",
  green: "#1B7A3A", greenBg: "#D4EDDA", greenTx: "#155724",
  red: "#C0392B", redBg: "#FCE4E4", redTx: "#721C24",
  teal: "#008B94", tealBg: "#D1ECF1", tealTx: "#0C5460",
  amber: "#8A5C00", amberBg: "#FFF8E1", amberTx: "#856404",
  blue: "#2D6FA8", blueBg: "#E3F0FF",
  forest: "#2D6A2D", crimson: "#8B1A1A",
  hintOnDark: "#C4B080",
};

const C = COLORS;

function PINConfirm({ title, amount, recipient, onConfirm, onCancel }) {
  const [pin, setPin] = useState("");
  const [useBio, setUseBio] = useState(false);
  const [bioState, setBioState] = useState("idle");
  const dots = [0,1,2,3];

  const handleDigit = (d) => {
    if (pin.length < 4) {
      const newPin = pin + d;
      setPin(newPin);
      if (newPin.length === 4) setTimeout(() => onConfirm(), 400);
    }
  };

  const handleBio = () => {
    setUseBio(true); setBioState("scanning");
    setTimeout(() => setBioState("success"), 1500);
    setTimeout(() => onConfirm(), 2200);
  };

  return (
    <div style={{ position:"absolute", inset:0, background:"rgba(26,18,8,0.6)", zIndex:100, display:"flex", flexDirection:"column", justifyContent:"flex-end" }}>
      <div style={{ background:C.cream, borderRadius:"20px 20px 0 0", padding:"20px 24px 32px" }}>
        <div style={{ width:40, height:4, borderRadius:2, background:C.border, margin:"0 auto 16px" }} />
        <div style={{ textAlign:"center", marginBottom:16 }}>
          <div style={{ width:48, height:48, borderRadius:"50%", background:C.redBg, margin:"0 auto 8px", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2C9.24 2 7 4.24 7 7v3H5v12h14V10h-2V7c0-2.76-2.24-5-5-5zm0 2c1.66 0 3 1.34 3 3v3H9V7c0-1.66 1.34-3 3-3zm0 10c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" fill={C.red}/></svg>
          </div>
          <div style={{ fontSize:16, fontWeight:600, color:C.ink }}>{title || "Confirm transaction"}</div>
          {amount && <div style={{ fontSize:22, fontWeight:700, color:C.gold, marginTop:4 }}>{amount}</div>}
          {recipient && <div style={{ fontSize:13, color:C.muted, marginTop:2 }}>to {recipient}</div>}
        </div>

        {!useBio ? (
          <>
            <div style={{ display:"flex", justifyContent:"center", gap:12, marginBottom:20 }}>
              {dots.map(i => (
                <div key={i} style={{ width:14, height:14, borderRadius:"50%", background: i < pin.length ? C.ink : C.border, transition:"background 0.15s" }} />
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, maxWidth:240, margin:"0 auto" }}>
              {[1,2,3,4,5,6,7,8,9,"bio",0,"del"].map(d => (
                <div key={d} onClick={() => {
                  if (d === "del") setPin(p => p.slice(0,-1));
                  else if (d === "bio") handleBio();
                  else handleDigit(String(d));
                }} style={{ height:48, borderRadius:12, background: d === "bio" ? C.tealBg : C.white, border:`0.5px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize: d === "bio" ? 11 : 18, fontWeight:500, color: d === "bio" ? C.teal : C.ink, cursor:"pointer" }}>
                  {d === "del" ? "←" : d === "bio" ? "Use fingerprint" : d}
                </div>
              ))}
            </div>
            <div style={{ textAlign:"center", fontSize:11, color:C.muted, marginTop:12 }}>Enter your 4-digit Qudi PIN</div>
          </>
        ) : (
          <div style={{ textAlign:"center", padding:"20px 0" }}>
            <div style={{ width:64, height:64, borderRadius:"50%", background: bioState === "success" ? C.greenBg : C.tealBg, margin:"0 auto 12px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, transition:"background 0.3s" }}>
              {bioState === "success" ? "✓" : "👆"}
            </div>
            <div style={{ fontSize:14, fontWeight:500, color: bioState === "success" ? C.green : C.teal }}>
              {bioState === "scanning" ? "Place your finger on the sensor..." : "Identity confirmed"}
            </div>
          </div>
        )}
        <div onClick={onCancel} style={{ textAlign:"center", fontSize:13, color:C.muted, marginTop:16, cursor:"pointer" }}>Cancel</div>
      </div>
    </div>
  );
}

function TrustBadge({ score, size = "small" }) {
  const level = score >= 90 ? { label: "Trusted", color: C.green, bg: C.greenBg } :
                score >= 70 ? { label: "Verified", color: C.teal, bg: C.tealBg } :
                score >= 40 ? { label: "Building trust", color: C.amber, bg: C.amberBg } :
                              { label: "New member", color: C.muted, bg: C.card };
  if (size === "small") {
    return <span style={{ fontSize:9, fontWeight:500, padding:"2px 6px", borderRadius:4, background:level.bg, color:level.color }}>{level.label} {score}%</span>;
  }
  return (
    <div style={{ background:level.bg, borderRadius:10, padding:"10px 14px", border:`0.5px solid ${level.color}` }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ fontSize:13, fontWeight:600, color:level.color }}>Trust score: {score}%</span>
        <span style={{ fontSize:10, fontWeight:500, padding:"2px 8px", borderRadius:12, background:level.color, color:C.white }}>{level.label}</span>
      </div>
      <div style={{ height:4, background:C.border, borderRadius:2, marginTop:8 }}>
        <div style={{ width:`${score}%`, height:4, borderRadius:2, background:level.color, transition:"width 0.5s" }} />
      </div>
      <div style={{ fontSize:10, color:level.color, marginTop:4 }}>Based on: 3 circles completed, 24 payments on time, 0 defaults</div>
    </div>
  );
}

function FraudAlert({ type, onDismiss }) {
  const alerts = {
    simSwap: { title: "SIM change detected", desc: "The recipient's MoMo number was recently ported. Payout frozen for 48 hours pending manual review.", severity: "critical", icon: "!" },
    multiCircle: { title: "Multi-circle risk flagged", desc: "This member is active in 4 other circles with early payout positions. Requires organiser approval to join.", severity: "high", icon: "!" },
    newMember: { title: "New member — payout locked", desc: "This member joined less than 2 cycles ago. They must complete 2 contribution cycles before receiving payouts.", severity: "medium", icon: "i" },
    guarantorSelf: { title: "Guarantor check failed", desc: "The nominated guarantor shares a device fingerprint with this member. A different guarantor is required.", severity: "critical", icon: "!" },
    walletMismatch: { title: "Wallet name mismatch", desc: "MoMo account name does not match the registered member name. Payout requires manual verification.", severity: "high", icon: "!" },
  };
  const a = alerts[type] || alerts.newMember;
  const colors = a.severity === "critical" ? { bg:C.redBg, border:C.red, fg:C.redTx, iconBg:C.red } :
                 a.severity === "high" ? { bg:C.amberBg, border:C.gold, fg:C.amberTx, iconBg:C.gold } :
                 { bg:C.tealBg, border:C.teal, fg:C.tealTx, iconBg:C.teal };
  return (
    <div style={{ background:colors.bg, borderRadius:12, padding:14, border:`0.5px solid ${colors.border}`, marginBottom:8 }}>
      <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
        <div style={{ width:28, height:28, borderRadius:"50%", background:colors.iconBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:700, color:C.white, flexShrink:0 }}>{a.icon}</div>
        <div>
          <div style={{ fontSize:13, fontWeight:600, color:colors.fg }}>{a.title}</div>
          <div style={{ fontSize:11, color:colors.fg, lineHeight:1.5, marginTop:2 }}>{a.desc}</div>
        </div>
      </div>
      {onDismiss && (
        <div onClick={onDismiss} style={{ marginTop:8, textAlign:"right" }}>
          <span style={{ fontSize:11, fontWeight:500, color:colors.fg, cursor:"pointer", textDecoration:"underline" }}>Dismiss</span>
        </div>
      )}
    </div>
  );
}

function Avatar({ initials, size = 32, bg = C.gold, color = C.ink }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.35, fontWeight: 700, color, flexShrink: 0 }}>
      {initials}
    </div>
  );
}

function Badge({ text, bg, color }) {
  return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 500, background: bg, color, marginRight: 4 }}>{text}</span>;
}

function Kente({ height = 4 }) {
  return <div style={{ height, background: C.gold, width: "100%" }} />;
}

function NavBar({ active, onNav }) {
  const items = ["Home", "Circles", "Insurance", "Guarantors", "More"];
  const screens = ["dashboard", "circleDetail", "insurance", "guarantor", "settings"];
  return (
    <div style={{ display: "flex", background: C.white, borderTop: `0.5px solid ${C.border}`, padding: "8px 0 12px", position: "relative" }}>
      {items.map((item, i) => (
        <div key={item} onClick={() => onNav(screens[i])} style={{ flex: 1, textAlign: "center", cursor: "pointer", color: active === i ? C.goldText : C.muted, fontSize: 10, fontWeight: active === i ? 600 : 400, padding: "4px 0", minHeight: 44 }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: active === i ? C.gold : C.hint, margin: "0 auto 3px" }} />
          {item}
        </div>
      ))}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: C.gold }} />
    </div>
  );
}

function Header({ title, subtitle, onBack, dark = false }) {
  const bg = dark ? C.ink : "transparent";
  const fg = dark ? C.cream : C.ink;
  const sub = dark ? C.hint : C.muted;
  return (
    <div style={{ background: bg, padding: "0 16px" }}>
      <Kente />
      <div style={{ display: "flex", alignItems: "center", padding: "12px 0 4px", gap: 12 }}>
        {onBack && <span onClick={onBack} style={{ fontSize: 22, cursor: "pointer", color: fg }}>←</span>}
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: fg }}>{title}</div>
          {subtitle && <div style={{ fontSize: 12, color: sub, marginTop: 2 }}>{subtitle}</div>}
        </div>
      </div>
    </div>
  );
}

function Btn({ children, primary, secondary, outline, onClick, style: s }) {
  const base = { padding: "12px 16px", borderRadius: 10, textAlign: "center", fontSize: 14, fontWeight: 500, cursor: "pointer", border: "none", width: "100%", ...s };
  if (primary) return <div onClick={onClick} style={{ ...base, background: C.gold, color: C.ink }}>{children}</div>;
  if (secondary) return <div onClick={onClick} style={{ ...base, background: C.ink, color: C.cream }}>{children}</div>;
  return <div onClick={onClick} style={{ ...base, background: C.white, color: C.ink, border: `0.5px solid ${C.border}` }}>{children}</div>;
}

// ===== SCREENS =====

function SplashScreen({ onNav }) {
  return (
    <div style={{ background: C.ink, height: "100%", display: "flex", flexDirection: "column" }}>
      <Kente height={6} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 32px" }}>
        <div style={{ width: 72, height: 72, borderRadius: 16, background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 700, color: C.ink, marginBottom: 12 }}>A</div>
        <div style={{ fontSize: 36, fontWeight: 700, color: C.white }}>Qudi</div>
        <div style={{ fontSize: 15, color: C.hint, marginTop: 4 }}>Your digital susu circle</div>
        <div style={{ fontSize: 11, color: C.muted, marginTop: 8 }}>Powered by MTN MoMo</div>
        <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
          {["No cash handling", "USSD payments", "Instant payouts"].map(t => (
            <span key={t} style={{ padding: "4px 10px", borderRadius: 14, border: `0.5px solid ${C.muted}`, fontSize: 11, color: C.hint }}>{t}</span>
          ))}
        </div>
      </div>
      <div style={{ padding: "0 32px 40px" }}>
        <Btn primary onClick={() => onNav("register")} style={{ marginBottom: 12 }}>Get started</Btn>
        <Btn onClick={() => onNav("dashboard")} style={{ background: C.ink, color: C.cream, border: `0.5px solid ${C.hint}` }}>Sign in</Btn>
        <div style={{ textAlign: "center", fontSize: 11, color: C.muted, marginTop: 24 }}>Trusted by 14,000+ susu groups across Ghana</div>
      </div>
      <Kente height={6} />
    </div>
  );
}

function DashboardScreen({ onNav }) {
  return (
    <div style={{ background: C.cream, minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <Kente />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: C.ink }}>Q</div>
          <span style={{ fontSize: 18, fontWeight: 700, color: C.ink }}>Qudi</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div onClick={() => onNav("notifications")} style={{ width: 32, height: 32, borderRadius: "50%", background: C.card, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🔔</div>
          <Avatar initials="AA" size={32} />
        </div>
      </div>
      <div style={{ padding: "0 16px" }}>
        <div style={{ fontSize: 13, color: C.muted }}>Good morning,</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: C.ink }}>Akosua Asante</div>
      </div>
      <div style={{ margin: "12px 16px", background: C.ink, borderRadius: 14, padding: "14px 18px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: C.gold }} />
        <div style={{ fontSize: 9, letterSpacing: 1, color: C.hint, textTransform: "uppercase" }}>Total across circles</div>
        <div style={{ fontSize: 30, fontWeight: 700, color: C.gold, margin: "4px 0" }}>GHS 3,400</div>
        <div style={{ fontSize: 11, color: C.hint }}>2 active circles · 15 members</div>
        <div style={{ display: "flex", gap: 8, position: "absolute", right: 18, top: 36 }}>
          {[{ v: "3", l: "Circles" }, { v: "85%", l: "Paid" }].map(m => (
            <div key={m.l} style={{ background: "rgba(255,255,255,0.08)", borderRadius: 8, padding: "6px 10px", textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.cream }}>{m.v}</div>
              <div style={{ fontSize: 9, color: C.hint }}>{m.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "4px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: C.ink }}>Your circles</span>
        <span style={{ fontSize: 12, color: C.goldText, cursor: "pointer" }}>See all</span>
      </div>
      {[
        { name: "Kantamanto Traders", meta: "Cycle 3 · Monthly · 10 members", amt: "₵1,400", badges: [{ t: "ACTIVE", bg: C.greenBg, c: C.greenTx }, { t: "Insured", bg: C.tealBg, c: C.tealTx }], prog: 70, init: "KT", iconBg: "#FFF3D6" },
        { name: "Madina Women Circle", meta: "Forming · Weekly · 3/5 joined", amt: "2 spots", badges: [{ t: "FORMING", bg: C.blueBg, c: C.blue }], prog: 60, init: "MW", iconBg: C.blueBg, accent: C.blue },
      ].map((c, i) => (
        <div key={i} onClick={() => onNav("circleDetail")} style={{ margin: "0 16px 8px", background: C.white, borderRadius: 12, padding: "10px 12px", border: `0.5px solid ${C.border}`, cursor: "pointer", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: c.accent || C.gold }} />
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: c.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: c.accent || C.gold }}>{c.init}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>{c.name}</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>{c.meta}</div>
              <div style={{ marginTop: 4 }}>{c.badges.map(b => <Badge key={b.t} text={b.t} bg={b.bg} color={b.c} />)}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: c.accent || C.ink }}>{c.amt}</div>
              <div style={{ width: 60, height: 4, background: C.border, borderRadius: 2, marginTop: 4 }}>
                <div style={{ width: `${c.prog}%`, height: 4, background: c.accent || C.green, borderRadius: 2 }} />
              </div>
            </div>
          </div>
        </div>
      ))}
      <div onClick={() => onNav("createCircle")} style={{ margin: "0 16px 8px", background: C.white, borderRadius: 12, padding: "14px 12px", border: `1px dashed ${C.gold}`, cursor: "pointer", display: "flex", alignItems: "center", gap: 10, justifyContent: "center" }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.cream, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: C.gold }}>+</div>
        <span style={{ fontSize: 14, fontWeight: 500, color: C.goldText }}>Create new circle</span>
      </div>
      <div style={{ margin: "0 16px 8px", background: C.white, borderRadius: 12, padding: "14px 12px", border: `0.5px solid ${C.border}`, position: "relative", overflow: "hidden", opacity: 0.75 }}>
        <div style={{ position: "absolute", inset: 0, backdropFilter: "blur(2px)", background: "rgba(247,242,232,0.4)", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: C.ink, borderRadius: 20, padding: "4px 14px", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: C.gold }}>Coming soon</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, filter: "blur(1px)" }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: C.card, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#006B3F", position: "absolute" }} />
            <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#012169", marginLeft: 10 }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>Mixed circles</div>
            <div style={{ fontSize: 11, color: C.muted }}>Ghana + UK diaspora in one circle</div>
          </div>
          <div style={{ fontSize: 11, color: C.teal, fontWeight: 500 }}>GBP ↔ GHS</div>
        </div>
        <div style={{ marginTop: 8, display: "flex", gap: 4, filter: "blur(1px)" }}>
          <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 4, background: C.tealBg, color: C.tealTx }}>Cross-border</span>
          <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 4, background: C.amberBg, color: C.amberTx }}>Multi-currency</span>
          <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 4, background: C.greenBg, color: C.greenTx }}>FCA regulated</span>
        </div>
      </div>
      <div style={{ padding: "8px 16px", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: C.ink }}>Alerts</span>
        <span style={{ fontSize: 12, color: C.red }}>2 new</span>
      </div>
      {[
        { text: "Ama Osei's payment failed — guarantor charged ₵200.", bg: C.redBg, border: C.red, color: C.redTx, cta: "Review", ctaBg: C.red, ctaFg: C.white },
        { text: "Insurance claim CLM-A3F8 under GLICO review.", bg: C.amberBg, border: C.gold, color: C.amberTx, cta: "Track", ctaBg: C.gold, ctaFg: C.ink },
      ].map((a, i) => (
        <div key={i} style={{ margin: "0 16px 6px", background: a.bg, borderRadius: 10, padding: "10px 12px", borderLeft: `3px solid ${a.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: a.color, flex: 1 }}>{a.text}</span>
          <span onClick={() => onNav(i === 0 ? "circleDetail" : "insurance")} style={{ padding: "4px 12px", borderRadius: 6, background: a.ctaBg, color: a.ctaFg, fontSize: 11, fontWeight: 500, cursor: "pointer", marginLeft: 8 }}>{a.cta}</span>
        </div>
      ))}
      <div style={{ display: "flex", gap: 6, padding: "10px 16px" }}>
        <Btn primary onClick={() => onNav("collectDues")} style={{ flex: 1, padding: 10 }}>Collect</Btn>
        <Btn secondary onClick={() => onNav("sendPayout")} style={{ flex: 1, padding: 10 }}>Pay out</Btn>
        <Btn onClick={() => onNav("insurance")} style={{ flex: 1, padding: 10 }}>Insure</Btn>
        <Btn onClick={() => onNav("history")} style={{ flex: 1, padding: 10 }}>History</Btn>
      </div>
      <div style={{ flex: 1 }} />
      <NavBar active={0} onNav={onNav} />
    </div>
  );
}

function CircleDetailScreen({ onNav }) {
  const [showFraudAlert, setShowFraudAlert] = useState(true);
  const members = [
    { i: "AA", n: "Akosua Asante", st: "PAID", bg: C.greenBg, fg: C.greenTx, trust: 92, verified: true },
    { i: "KM", n: "Kofi Mensah", st: "PAID", bg: C.greenBg, fg: C.greenTx, trust: 88, verified: true },
    { i: "YD", n: "Yaw Darko", st: "PAID", bg: C.greenBg, fg: C.greenTx, trust: 85, verified: true },
    { i: "AO", n: "Ama Osei", st: "FAILED", bg: C.redBg, fg: C.red, trust: 62, verified: true },
    { i: "KB", n: "Kwame Boateng", st: "PENDING", bg: C.amberBg, fg: C.amber, trust: 45, verified: true },
  ];
  return (
    <div style={{ background: C.cream, minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ background: C.ink, padding: "0 0 16px" }}>
        <Kente />
        <div style={{ padding: "12px 16px 0", display: "flex", alignItems: "center", gap: 12 }}>
          <span onClick={() => onNav("dashboard")} style={{ fontSize: 22, cursor: "pointer", color: C.cream }}>←</span>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.cream }}>Kantamanto Traders</div>
            <div style={{ fontSize: 12, color: C.hint }}>GHS 200 · Monthly · 10 members</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4, padding: "10px 16px 0", flexWrap: "wrap" }}>
          <Badge text="ACTIVE" bg="rgba(76,175,80,0.15)" color="#4CAF50" />
          <Badge text="Cycle 3" bg="rgba(235,160,32,0.15)" color={C.gold} />
          <Badge text="8 insured" bg="rgba(77,208,225,0.15)" color="#4DD0E1" />
          <Badge text="ESCROW" bg="rgba(76,175,80,0.15)" color="#4CAF50" />
          <Badge text="Guarantors optional" bg="rgba(235,160,32,0.15)" color="#EBA020" />
        </div>
      </div>

      <div style={{ margin: "12px 16px", background: C.white, borderRadius: 12, padding: 14, border: `0.5px solid ${C.border}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 9, color: C.muted, letterSpacing: 1, textTransform: "uppercase" }}>Pot balance (in escrow)</div>
          <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 4, background: C.greenBg, color: C.greenTx }}>Protected</span>
        </div>
        <div style={{ fontSize: 28, fontWeight: 700, color: C.gold }}>GHS 1,400</div>
        <div style={{ fontSize: 11, color: C.muted }}>GHS 2,000 expected · 7 of 10 paid</div>
        <div style={{ height: 4, background: C.border, borderRadius: 2, marginTop: 8 }}>
          <div style={{ width: "70%", height: 4, background: C.gold, borderRadius: 2 }} />
        </div>
        <div style={{ fontSize: 9, color: C.green, marginTop: 4 }}>Funds held in Qudi escrow — never in organiser's wallet</div>
      </div>

      {showFraudAlert && (
        <div style={{ padding: "0 16px" }}>
          <FraudAlert type="walletMismatch" onDismiss={() => setShowFraudAlert(false)} />
        </div>
      )}

      <div style={{ margin: "0 16px 12px", background: C.amberBg, borderRadius: 10, padding: "8px 12px", border: `0.5px solid ${C.gold}` }}>
        <div style={{ fontSize: 9, color: C.amber, fontWeight: 500, textTransform: "uppercase" }}>This cycle's recipient</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 2 }}>
          <span style={{ fontSize: 12, color: C.amber, fontWeight: 500 }}>Yaw Darko · #3 · Gets GHS 1,960</span>
          <TrustBadge score={85} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, padding: "0 16px 12px" }}>
        <Btn primary onClick={() => onNav("collectDues")} style={{ flex: 1, padding: 10, fontSize: 12 }}>Collect dues</Btn>
        <Btn secondary onClick={() => onNav("sendPayout")} style={{ flex: 1, padding: 10, fontSize: 12 }}>Pay out</Btn>
        <Btn onClick={() => onNav("insurance")} style={{ flex: 1, padding: 10, fontSize: 12, color: C.teal, border: `0.5px solid ${C.teal}` }}>Insure</Btn>
      </div>
      <div style={{ padding: "0 16px 8px", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>Members</span>
        <span style={{ fontSize: 12, color: C.goldText, cursor: "pointer" }}>Add member</span>
      </div>
      {members.map((m, i) => (
        <div key={i} onClick={() => onNav("memberProfile")} style={{ margin: "0 16px 6px", background: C.white, borderRadius: 8, padding: "8px 12px", border: `0.5px solid ${m.st === "FAILED" ? C.red : C.border}`, display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
          <Avatar initials={m.i} size={32} />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{m.n}</span>
              {m.verified && <span style={{ fontSize: 9, color: C.green }}>✓</span>}
            </div>
            <div style={{ fontSize: 10, color: C.muted }}>Trust: {m.trust}%{m.trust < 50 ? " · New member" : ""}</div>
          </div>
          <Badge text={m.st} bg={m.bg} color={m.fg} />
        </div>
      ))}
      <div style={{ flex: 1 }} />
      <NavBar active={1} onNav={onNav} />
    </div>
  );
}

function CollectDuesScreen({ onNav }) {
  const [showPIN, setShowPIN] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const members = [
    { n: "Akosua Asante", i: "AA", trust: 92, risk: null },
    { n: "Kofi Mensah", i: "KM", trust: 88, risk: null },
    { n: "Yaw Darko", i: "YD", trust: 85, risk: null },
    { n: "Ama Osei", i: "AO", trust: 62, risk: "Failed last cycle — guarantor was charged" },
    { n: "Kwame Boateng", i: "KB", trust: 45, risk: "New member — joined 1 cycle ago" },
  ];

  return (
    <div style={{ background: C.cream, minHeight: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
      {showPIN && (
        <PINConfirm
          title="Authorise collection"
          amount="GHS 2,000"
          recipient="10 USSD prompts"
          onConfirm={() => { setShowPIN(false); onNav("liveCollection"); }}
          onCancel={() => setShowPIN(false)}
        />
      )}
      {showConfirm && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(26,18,8,0.6)", zIndex: 90, display: "flex", flexDirection: "column", justifyContent: "center", padding: 24 }}>
          <div style={{ background: C.cream, borderRadius: 16, padding: 20 }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: C.ink, marginBottom: 8 }}>Confirm collection</div>
            <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, marginBottom: 12 }}>
              This will send USSD payment prompts to 10 members' phones via MTN MoMo. Each member will see a *170# prompt requesting GHS 200. This action cannot be undone.
            </div>
            <FraudAlert type="newMember" />
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <Btn onClick={() => setShowConfirm(false)} style={{ flex: 1, padding: 10 }}>Cancel</Btn>
              <Btn primary onClick={() => { setShowConfirm(false); setShowPIN(true); }} style={{ flex: 1, padding: 10 }}>Confirm & enter PIN</Btn>
            </div>
          </div>
        </div>
      )}
      <Header title="Collect dues" subtitle="Cycle 3 · Kantamanto Traders" onBack={() => onNav("circleDetail")} />
      <div style={{ margin: "12px 16px", background: C.white, borderRadius: 12, padding: 14, border: `0.5px solid ${C.border}` }}>
        <div style={{ fontSize: 9, color: C.muted, letterSpacing: 1, textTransform: "uppercase" }}>Total to collect</div>
        <div style={{ fontSize: 32, fontWeight: 700, color: C.ink }}>GHS 2,000</div>
        <div style={{ fontSize: 12, color: C.muted }}>10 members × GHS 200 each</div>
      </div>

      <div style={{ padding: "0 16px 8px", fontSize: 11, fontWeight: 600, color: C.ink }}>Pre-collection security checks</div>
      <div style={{ margin: "0 16px 8px", background: C.greenBg, borderRadius: 8, padding: "8px 12px", border: `0.5px solid ${C.green}` }}>
        <div style={{ fontSize: 11, fontWeight: 500, color: C.greenTx }}>All 10 members identity-verified (Ghana Card + MoMo)</div>
      </div>
      <div style={{ margin: "0 16px 8px", background: C.greenBg, borderRadius: 8, padding: "8px 12px", border: `0.5px solid ${C.green}` }}>
        <div style={{ fontSize: 11, fontWeight: 500, color: C.greenTx }}>6 of 10 members have guarantors (optional in this circle)</div>
      </div>
      <div style={{ margin: "0 16px 12px", background: C.amberBg, borderRadius: 8, padding: "8px 12px", border: `0.5px solid ${C.gold}` }}>
        <div style={{ fontSize: 11, fontWeight: 500, color: C.amber }}>1 member flagged — Ama Osei failed last cycle (guarantor covered)</div>
      </div>

      <div style={{ padding: "0 16px 8px", fontSize: 14, fontWeight: 600, color: C.ink }}>Members to notify</div>
      {members.map((m, i) => (
        <div key={i} style={{ margin: "0 16px 4px", background: C.white, borderRadius: 8, padding: "8px 12px", border: `0.5px solid ${m.risk ? C.gold : C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Avatar initials={m.i} size={28} />
            <div>
              <span style={{ fontSize: 13, fontWeight: 500, color: C.ink }}>{m.n}</span>
              {m.risk && <div style={{ fontSize: 9, color: C.amber, marginTop: 1 }}>{m.risk}</div>}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: C.green }}>+GHS 200</div>
            <TrustBadge score={m.trust} />
          </div>
        </div>
      ))}
      <div style={{ textAlign: "center", fontSize: 11, color: C.muted, padding: 8 }}>+ 5 more verified members</div>
      <div style={{ padding: "8px 16px 16px" }}>
        <Btn primary onClick={() => setShowConfirm(true)}>
          <div>Send collection requests</div>
          <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>Requires PIN · 10 USSD prompts via MTN MoMo</div>
        </Btn>
      </div>
    </div>
  );
}

function LiveCollectionScreen({ onNav }) {
  const [count, setCount] = useState(5);
  useEffect(() => {
    if (count < 10) {
      const timer = setTimeout(() => setCount(c => Math.min(c + 1, 10)), 1200);
      return () => clearTimeout(timer);
    }
  }, [count]);
  const payments = [
    { n: "Akosua Asante", t: "Just now", s: "paid" }, { n: "Kofi Mensah", t: "12s ago", s: "paid" },
    { n: "Yaw Darko", t: "28s ago", s: "paid" }, { n: "Ama Osei", t: "1m ago", s: "paid" },
    { n: "Kwame Boateng", t: "2m ago", s: "paid" }, { n: "Ama Osei", t: "Sent", s: "failed" },
    { n: "Kojo Acheampong", t: "Sent", s: "waiting" }, { n: "Adwoa Nimako", t: "Sent", s: "waiting" },
  ];
  return (
    <div style={{ background: C.cream, minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <Header title="Collecting..." onBack={() => onNav("collectDues")} />
      <div style={{ margin: "12px 16px", background: C.ink, borderRadius: 14, padding: "14px 18px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: C.gold }} />
        <div style={{ fontSize: 9, color: C.hint, letterSpacing: 1, textTransform: "uppercase" }}>Live — awaiting confirmations</div>
        <div style={{ fontSize: 48, fontWeight: 700, color: C.cream }}>{count} / 10</div>
        <div style={{ fontSize: 11, color: C.hint }}>members confirmed · GHS {count * 200} collected</div>
        <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2, marginTop: 8 }}>
          <div style={{ width: `${count * 10}%`, height: 4, background: C.gold, borderRadius: 2, transition: "width 0.5s" }} />
        </div>
      </div>
      <div style={{ padding: "4px 16px 8px", fontSize: 14, fontWeight: 600, color: C.ink }}>Payment status</div>
      {payments.slice(0, Math.min(count + 3, 8)).map((p, i) => (
        <div key={i} style={{ margin: "0 16px 4px", background: C.white, borderRadius: 8, padding: "8px 12px", border: `0.5px solid ${C.border}`, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: p.s === "paid" ? C.gold : p.s === "failed" ? C.redBg : C.border, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: p.s === "paid" ? C.ink : p.s === "failed" ? C.red : C.muted }}>
            {p.s === "paid" ? "✓" : p.s === "failed" ? "✗" : "···"}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.ink }}>{p.n}</div>
            <div style={{ fontSize: 10, color: C.muted }}>{p.t}</div>
          </div>
          <span style={{ fontSize: 12, fontWeight: 500, color: p.s === "paid" ? C.green : p.s === "failed" ? C.red : C.muted }}>
            {p.s === "paid" ? "GHS 200" : p.s === "failed" ? "Failed" : "Waiting..."}
          </span>
        </div>
      ))}
      {count >= 7 && (
        <div style={{ padding: "16px" }}>
          <Btn primary onClick={() => onNav("sendPayout")}>Proceed to payout →</Btn>
        </div>
      )}
      <div style={{ flex: 1 }} />
    </div>
  );
}

function SendPayoutScreen({ onNav }) {
  const [showPIN, setShowPIN] = useState(false);
  const [walletVerified, setWalletVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    setVerifying(true);
    const t = setTimeout(() => { setWalletVerified(true); setVerifying(false); }, 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ background: C.cream, minHeight: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
      {showPIN && (
        <PINConfirm
          title="Confirm payout"
          amount="GHS 1,960"
          recipient="Yaw Darko"
          onConfirm={() => { setShowPIN(false); onNav("payoutSuccess"); }}
          onCancel={() => setShowPIN(false)}
        />
      )}
      <Header title="Send payout" onBack={() => onNav("circleDetail")} />
      <div style={{ background: C.ink, margin: 0, padding: "20px 0", textAlign: "center" }}>
        <Avatar initials="YD" size={64} bg={C.gold} color={C.ink} />
        <div style={{ fontSize: 18, fontWeight: 700, color: C.cream, marginTop: 8 }}>Yaw Darko</div>
        <div style={{ fontSize: 12, color: C.hint }}>0257891234 · Cycle 3 recipient</div>
        <div style={{ display: "inline-block", padding: "4px 12px", borderRadius: 12, border: `0.5px solid ${C.hint}`, fontSize: 10, color: C.hint, marginTop: 8 }}>Position #3</div>
      </div>

      <div style={{ padding: "12px 16px 0" }}>
        <div style={{ background: C.white, borderRadius: 12, padding: 14, border: `0.5px solid ${C.border}`, marginBottom: 12 }}>
          {[{ l: "Members contributed", v: "10 × GHS 200" }, { l: "Total collected", v: "GHS 2,000" }, { l: "MTN MoMo fee (2%)", v: "− GHS 40" }].map((d, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 12 }}>
              <span style={{ color: C.muted }}>{d.l}</span>
              <span style={{ fontWeight: 500, color: C.ink }}>{d.v}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>Yaw receives</span>
          <span style={{ fontSize: 28, fontWeight: 700, color: C.gold }}>GHS 1,960</span>
        </div>

        <div style={{ fontSize: 11, fontWeight: 600, color: C.ink, marginBottom: 6 }}>Security checks</div>

        {verifying ? (
          <div style={{ background: C.amberBg, borderRadius: 8, padding: "10px 12px", border: `0.5px solid ${C.gold}`, marginBottom: 6, fontSize: 12, color: C.amber }}>
            Verifying wallet... checking MoMo account name matches registered identity
          </div>
        ) : (
          <div style={{ background: C.greenBg, borderRadius: 8, padding: "10px 12px", border: `0.5px solid ${C.green}`, marginBottom: 6 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: C.greenTx }}>Wallet verified</div>
            <div style={{ fontSize: 10, color: C.greenTx }}>MoMo name "Yaw Darko" matches registered identity. No SIM changes detected.</div>
          </div>
        )}

        <div style={{ background: C.greenBg, borderRadius: 8, padding: "10px 12px", border: `0.5px solid ${C.green}`, marginBottom: 6 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: C.greenTx }}>Identity verified — Ghana Card NIA-123456789</div>
        </div>

        <div style={{ background: C.tealBg, borderRadius: 8, padding: "10px 12px", border: `0.5px solid ${C.teal}`, marginBottom: 6 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: C.tealTx }}>Insurance: GLICO certificate active</div>
          <div style={{ fontSize: 10, color: C.tealTx }}>Guarantor: Efua Boateng (ACTIVE) — no defaults this cycle</div>
        </div>

        <div style={{ background: C.white, borderRadius: 8, padding: "10px 12px", border: `0.5px solid ${C.border}`, marginBottom: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 12, color: C.ink }}>Trust score</span>
            <TrustBadge score={85} />
          </div>
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <div style={{ padding: "0 16px 8px", fontSize: 10, color: C.muted, textAlign: "center" }}>
        Requires PIN or biometric confirmation. All payouts are logged with SHA-256 audit trail.
      </div>
      <div style={{ padding: "0 16px 16px" }}>
        <Btn primary onClick={() => walletVerified ? setShowPIN(true) : null} style={{ opacity: walletVerified ? 1 : 0.5 }}>
          {walletVerified ? "Confirm & send GHS 1,960" : "Verifying wallet..."}
        </Btn>
        <div style={{ marginTop: 8 }}><Btn onClick={() => onNav("circleDetail")}>Schedule for later</Btn></div>
      </div>
    </div>
  );
}

function ConfettiParticle({ delay, color, left }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  if (!visible) return null;
  const size = 6 + Math.random() * 8;
  const duration = 1.8 + Math.random() * 1.5;
  const rotation = Math.random() * 360;
  const drift = -30 + Math.random() * 60;
  return (
    <div style={{
      position: "absolute", left: `${left}%`, top: -10, width: size, height: size * 0.6,
      background: color, borderRadius: 2, opacity: 0.9, zIndex: 10,
      animation: `confettiFall ${duration}s ease-in forwards`,
      transform: `rotate(${rotation}deg)`,
    }} />
  );
}

function PayoutSuccessScreen({ onNav }) {
  const [showConfetti, setShowConfetti] = useState(true);
  const [checkScale, setCheckScale] = useState(0);
  const [textOpacity, setTextOpacity] = useState(0);

  useEffect(() => {
    setTimeout(() => setCheckScale(1), 200);
    setTimeout(() => setTextOpacity(1), 600);
    setTimeout(() => setShowConfetti(false), 4000);
  }, []);

  const confettiColors = [C.gold, C.forest, C.crimson, C.ink, C.gold, C.forest, "#EBA020", "#2D6A2D", "#8B1A1A"];
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i, delay: Math.random() * 800, color: confettiColors[i % confettiColors.length], left: Math.random() * 100,
  }));

  return (
    <div style={{ background: C.cream, minHeight: "100%", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", overflow: "hidden" }}>
      <style>{`
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.9; }
          20% { opacity: 1; }
          100% { transform: translateY(700px) rotate(720deg); opacity: 0; }
        }
        @keyframes checkBounce {
          0% { transform: scale(0); }
          60% { transform: scale(1.15); }
          80% { transform: scale(0.95); }
          100% { transform: scale(1); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(235,160,32,0.4); }
          50% { box-shadow: 0 0 0 16px rgba(235,160,32,0); }
        }
      `}</style>
      {showConfetti && particles.map(p => (
        <ConfettiParticle key={p.id} delay={p.delay} color={p.color} left={p.left} />
      ))}
      <Kente />
      <div style={{ marginTop: 80, width: 88, height: 88, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 700, color: C.ink, animation: "checkBounce 0.6s ease-out 0.2s both, pulseGlow 2s ease-in-out 0.8s 3", zIndex: 5 }}>
        ✓
      </div>
      <div style={{ opacity: textOpacity, transition: "opacity 0.5s", textAlign: "center", zIndex: 5 }}>
        <div style={{ fontSize: 28, fontWeight: 700, color: C.ink, marginTop: 16 }}>Payout sent!</div>
        <div style={{ fontSize: 14, color: C.muted, marginTop: 4 }}>GHS 1,960 is on its way to</div>
        <div style={{ fontSize: 16, fontWeight: 600, color: C.ink }}>Yaw Darko</div>
      </div>
      <div style={{ margin: "20px 16px", background: C.white, borderRadius: 12, padding: 14, border: `0.5px solid ${C.border}`, width: "calc(100% - 32px)", opacity: textOpacity, transition: "opacity 0.5s 0.3s", zIndex: 5 }}>
        {[{ l: "Amount sent", v: "GHS 1,960" }, { l: "MoMo fee", v: "GHS 40" }, { l: "Reference", v: "MTN-9F2A1C8B" }, { l: "Timestamp", v: "19 Mar 2026, 10:42 AM" }].map((d, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "3px 0", fontSize: 12 }}>
            <span style={{ color: C.muted }}>{d.l}</span>
            <span style={{ fontWeight: 600, color: C.ink }}>{d.v}</span>
          </div>
        ))}
      </div>
      <div style={{ margin: "0 16px", background: C.tealBg, borderRadius: 8, padding: "8px 12px", border: `0.5px solid ${C.teal}`, width: "calc(100% - 32px)", fontSize: 11, color: C.tealTx, zIndex: 5 }}>
        🛡 Insurance: no claim triggered · GLICO notified
      </div>
      <div style={{ margin: "8px 16px", background: C.amberBg, borderRadius: 10, padding: "8px 14px", border: `0.5px solid ${C.gold}`, width: "calc(100% - 32px)", zIndex: 5 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: C.amber }}>Next: Cycle 4</div>
        <div style={{ fontSize: 11, color: C.amber }}>Recipient: Abena Ofori · Due: 1 Apr 2026</div>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ padding: "0 16px 16px", width: "100%", zIndex: 5 }}>
        <Btn primary onClick={() => onNav("dashboard")}>Back to dashboard</Btn>
        <div style={{ marginTop: 8 }}><Btn>Share receipt</Btn></div>
      </div>
    </div>
  );
}

function CreateCircleScreen({ onNav }) {
  const [step, setStep] = useState(1);
  const [payoutMethod, setPayoutMethod] = useState(null);
  const [guarantorPolicy, setGuarantorPolicy] = useState(null);
  const [memberOrder, setMemberOrder] = useState([
    { i: "AA", n: "Akosua Asante", pos: 1, agreed: false },
    { i: "KM", n: "Kofi Mensah", pos: 2, agreed: false },
    { i: "YD", n: "Yaw Darko", pos: 3, agreed: false },
    { i: "AO", n: "Ama Osei", pos: 4, agreed: false },
    { i: "KB", n: "Kwame Boateng", pos: 5, agreed: false },
  ]);
  const [allAgreed, setAllAgreed] = useState(false);

  const steps = ["Details", "Payout order", "Members", "Review"];

  const moveUp = (idx) => {
    if (idx === 0) return;
    const newOrder = [...memberOrder];
    [newOrder[idx - 1], newOrder[idx]] = [newOrder[idx], newOrder[idx - 1]];
    newOrder.forEach((m, i) => m.pos = i + 1);
    setMemberOrder(newOrder);
  };

  const moveDown = (idx) => {
    if (idx === memberOrder.length - 1) return;
    const newOrder = [...memberOrder];
    [newOrder[idx], newOrder[idx + 1]] = [newOrder[idx + 1], newOrder[idx]];
    newOrder.forEach((m, i) => m.pos = i + 1);
    setMemberOrder(newOrder);
  };

  const toggleAgree = (idx) => {
    const newOrder = [...memberOrder];
    newOrder[idx].agreed = !newOrder[idx].agreed;
    setMemberOrder(newOrder);
    setAllAgreed(newOrder.every(m => m.agreed));
  };

  const payoutMethods = [
    { id: "fixed", title: "Fixed rotation", tag: "Most common", tagBg: C.amberBg, tagFg: C.amber,
      desc: "Organiser sets the payout order. Each member knows their position upfront. Transparent and predictable.",
      detail: "Position 1 collects first, then 2, then 3... Everyone sees the full schedule." },
    { id: "random", title: "Random draw each cycle", tag: "Fair", tagBg: C.tealBg, tagFg: C.teal,
      desc: "App randomly selects the next recipient before each collection. No one knows who's next.",
      detail: "Qudi shows a live draw animation for transparency. Each member can only win once." },
    { id: "need", title: "Organiser decides (need-based)", tag: "Flexible", tagBg: C.greenBg, tagFg: C.greenTx,
      desc: "Organiser picks who receives next based on urgency — school fees, medical bills, business needs.",
      detail: "Requires high trust. Qudi logs every decision for accountability and transparency." },
    { id: "fcfs", title: "First come, first served", tag: "New", tagBg: "#E8ECFF", tagFg: "#3A48C8",
      desc: "Members who pay their contribution first get priority for earlier payout positions each cycle.",
      detail: "Rewards prompt payment. Position resets every cycle based on payment speed." },
  ];

  return (
    <div style={{ background: C.cream, minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <Header title="Create a circle" onBack={() => step > 1 ? setStep(step - 1) : onNav("dashboard")} />
      <div style={{ display: "flex", alignItems: "center", padding: "8px 16px 16px", gap: 0 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: i < step ? C.gold : i === step - 1 ? C.gold : C.border, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: i < step ? C.ink : C.muted, flexShrink: 0 }}>{i + 1}</div>
            <div style={{ fontSize: 9, color: i === step - 1 ? C.gold : C.muted, marginLeft: 4, fontWeight: i === step - 1 ? 600 : 400 }}>{s}</div>
            {i < 3 && <div style={{ flex: 1, height: 2, background: i < step - 1 ? C.gold : C.border, margin: "0 4px" }} />}
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 16px" }}>
        {step === 1 && (
          <>
            <div style={{ background: C.white, borderRadius: 10, padding: "8px 12px", border: `0.5px solid ${C.gold}`, marginBottom: 10 }}>
              <div style={{ fontSize: 9, color: C.goldText, textTransform: "uppercase", letterSpacing: 0.5 }}>Circle name</div>
              <div style={{ fontSize: 14, color: C.ink, marginTop: 4 }}>Kantamanto Traders Susu</div>
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              <div style={{ flex: 1, background: C.white, borderRadius: 10, padding: "8px 12px", border: `0.5px solid ${C.border}` }}>
                <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase" }}>Contribution (GHS)</div>
                <div style={{ fontSize: 14, color: C.ink, marginTop: 4 }}>200</div>
              </div>
              <div style={{ flex: 1, background: C.white, borderRadius: 10, padding: "8px 12px", border: `0.5px solid ${C.border}` }}>
                <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase" }}>Max members</div>
                <div style={{ fontSize: 14, color: C.ink, marginTop: 4 }}>10</div>
              </div>
            </div>
            <div style={{ fontSize: 9, color: C.muted, textTransform: "uppercase", marginBottom: 6 }}>Collection frequency</div>
            <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
              {["Weekly", "Every 2 wks", "Monthly"].map((f, i) => (
                <div key={f} style={{ flex: 1, padding: "8px 0", borderRadius: 8, textAlign: "center", fontSize: 12, fontWeight: 500, background: i === 2 ? C.gold : C.white, color: i === 2 ? C.ink : C.muted, border: i < 2 ? `0.5px solid ${C.border}` : "none", cursor: "pointer" }}>{f}</div>
              ))}
            </div>

            <div style={{ fontSize: 12, fontWeight: 600, color: C.ink, marginBottom: 6 }}>Guarantor policy</div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 8, lineHeight: 1.5 }}>Choose whether members need a guarantor. Close family circles may not need one.</div>

            {[
              { id: "required", label: "Required for all", desc: "Every member must nominate a verified guarantor before joining. Best for new or open circles.", icon: "🔒", tag: "Most secure", tagBg: C.greenBg, tagFg: C.greenTx },
              { id: "optional", label: "Optional (member choice)", desc: "Members can add a guarantor for higher trust score, but it's not mandatory. Good for mixed circles.", icon: "🤝", tag: "Recommended", tagBg: C.amberBg, tagFg: C.amberTx },
              { id: "none", label: "Not needed", desc: "No guarantors required. For established family or close friends who trust each other fully.", icon: "👨‍👩‍👧‍👦", tag: "Trust-based", tagBg: C.tealBg, tagFg: C.tealTx },
            ].map(g => (
              <div key={g.id} onClick={() => setGuarantorPolicy(g.id)} style={{ background: C.white, borderRadius: 10, padding: "10px 12px", border: guarantorPolicy === g.id ? `2px solid ${C.gold}` : `0.5px solid ${C.border}`, marginBottom: 6, cursor: "pointer", display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 18, flexShrink: 0, marginTop: 2 }}>{g.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{g.label}</span>
                    <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 4, background: g.tagBg, color: g.tagFg }}>{g.tag}</span>
                  </div>
                  <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.5, marginTop: 2 }}>{g.desc}</div>
                </div>
                {guarantorPolicy === g.id && <div style={{ width: 20, height: 20, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: C.ink, flexShrink: 0 }}>✓</div>}
              </div>
            ))}

            {guarantorPolicy === "none" && (
              <div style={{ background: C.amberBg, borderRadius: 8, padding: "8px 12px", border: `0.5px solid ${C.gold}`, marginBottom: 8, fontSize: 11, color: C.amber, lineHeight: 1.5 }}>
                Without guarantors, if a member misses a payment, no one covers the shortfall. The circle's pot will be incomplete for that cycle. Insurance can still provide protection.
              </div>
            )}

            {guarantorPolicy === "optional" && (
              <div style={{ background: C.tealBg, borderRadius: 8, padding: "8px 12px", border: `0.5px solid ${C.teal}`, marginBottom: 8, fontSize: 11, color: C.tealTx, lineHeight: 1.5 }}>
                Members who add a guarantor get a higher trust score and may receive earlier payout positions. Members without a guarantor are still welcome but carry slightly more risk for the circle.
              </div>
            )}

            <Btn primary onClick={() => setStep(2)}>Next: Choose payout order →</Btn>
          </>
        )}

        {step === 2 && (
          <>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 4 }}>How should payouts be ordered?</div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 12, lineHeight: 1.5 }}>This decides who receives the pot first. Choose the method that works best for your circle — members will be asked to agree.</div>
            {payoutMethods.map((m) => (
              <div key={m.id} onClick={() => setPayoutMethod(m.id)} style={{ background: C.white, borderRadius: 12, padding: 14, border: payoutMethod === m.id ? `2px solid ${C.gold}` : `0.5px solid ${C.border}`, marginBottom: 8, cursor: "pointer", position: "relative" }}>
                {payoutMethod === m.id && (
                  <div style={{ position: "absolute", top: 10, right: 12, width: 22, height: 22, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: C.ink }}>✓</div>
                )}
                <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>{m.title}</span>
                  <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 4, background: m.tagBg, color: m.tagFg }}>{m.tag}</span>
                </div>
                <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.5, marginBottom: 4 }}>{m.desc}</div>
                {payoutMethod === m.id && (
                  <div style={{ fontSize: 11, color: C.ink, background: C.cream, borderRadius: 6, padding: "6px 10px", marginTop: 6, lineHeight: 1.5 }}>{m.detail}</div>
                )}
              </div>
            ))}
            <div style={{ marginTop: 8 }}>
              <Btn primary onClick={() => payoutMethod && setStep(3)} style={{ opacity: payoutMethod ? 1 : 0.5 }}>
                Next: Add members →
              </Btn>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 4 }}>Add members & set order</div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 12, lineHeight: 1.5 }}>
              {payoutMethod === "fixed" ? "Drag members to set the payout order. Position 1 receives the pot first." :
               payoutMethod === "random" ? "Add your members. The app will randomly draw the recipient each cycle." :
               payoutMethod === "need" ? "Add your members. You'll choose who receives the pot each cycle based on need." :
               "Add your members. Whoever pays their contribution fastest each cycle gets the earliest payout position."}
            </div>

            {payoutMethod === "fixed" && (
              <div style={{ background: C.amberBg, borderRadius: 8, padding: "8px 12px", border: `0.5px solid ${C.gold}`, marginBottom: 12, fontSize: 11, color: C.amber }}>
                Use the arrows to reorder. Members will be asked to agree to their position before the circle launches.
              </div>
            )}

            {memberOrder.map((m, idx) => (
              <div key={m.i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                {payoutMethod === "fixed" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <div onClick={() => moveUp(idx)} style={{ width: 24, height: 20, borderRadius: 4, background: idx === 0 ? C.border : C.white, border: `0.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, cursor: idx === 0 ? "default" : "pointer", color: idx === 0 ? C.border : C.ink }}>↑</div>
                    <div onClick={() => moveDown(idx)} style={{ width: 24, height: 20, borderRadius: 4, background: idx === memberOrder.length - 1 ? C.border : C.white, border: `0.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, cursor: idx === memberOrder.length - 1 ? "default" : "pointer", color: idx === memberOrder.length - 1 ? C.border : C.ink }}>↓</div>
                  </div>
                )}
                <div style={{ flex: 1, background: C.white, borderRadius: 10, padding: "10px 12px", border: `0.5px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10 }}>
                  {payoutMethod === "fixed" && (
                    <div style={{ width: 24, height: 24, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: C.ink, flexShrink: 0 }}>{m.pos}</div>
                  )}
                  <Avatar initials={m.i} size={28} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: C.ink }}>{m.n}</div>
                    {payoutMethod === "fixed" && (
                      <div style={{ fontSize: 10, color: C.muted }}>
                        {m.pos === 1 ? "Receives payout first" : `Receives payout in cycle ${m.pos}`}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, marginBottom: 16, padding: "10px 12px", background: C.white, borderRadius: 10, border: `1px dashed ${C.gold}`, cursor: "pointer" }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.cream, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: C.gold }}>+</div>
              <span style={{ fontSize: 13, color: C.goldText, fontWeight: 500 }}>Invite more members via WhatsApp</span>
            </div>

            <Btn primary onClick={() => setStep(4)}>Next: Review & get agreement →</Btn>
          </>
        )}

        {step === 4 && (
          <>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 4 }}>Review & member agreement</div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 12, lineHeight: 1.5 }}>
              All members must agree to the circle terms before launch. Qudi will send each member a confirmation via MoMo USSD.
            </div>

            <div style={{ background: C.white, borderRadius: 12, padding: 14, border: `0.5px solid ${C.border}`, marginBottom: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 8 }}>Circle summary</div>
              {[
                { l: "Circle name", v: "Kantamanto Traders Susu" },
                { l: "Contribution", v: "GHS 200 / month" },
                { l: "Members", v: `${memberOrder.length} members` },
                { l: "Total pot", v: `GHS ${memberOrder.length * 200}` },
                { l: "Payout method", v: payoutMethods.find(m => m.id === payoutMethod)?.title },
                { l: "Guarantors", v: guarantorPolicy === "required" ? "Required for all" : guarantorPolicy === "optional" ? "Optional (member choice)" : "Not needed (trust-based)" },
                { l: "Duration", v: `${memberOrder.length} months (${memberOrder.length} cycles)` },
              ].map((d, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 12, borderBottom: i < 5 ? `0.5px solid ${C.cream}` : "none" }}>
                  <span style={{ color: C.muted }}>{d.l}</span>
                  <span style={{ fontWeight: 500, color: C.ink, textAlign: "right", maxWidth: "60%" }}>{d.v}</span>
                </div>
              ))}
            </div>

            {payoutMethod === "fixed" && (
              <div style={{ background: C.white, borderRadius: 12, padding: 14, border: `0.5px solid ${C.border}`, marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 8 }}>Payout schedule</div>
                {memberOrder.map((m, i) => (
                  <div key={m.i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: i < memberOrder.length - 1 ? `0.5px solid ${C.cream}` : "none" }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: C.ink }}>{m.pos}</div>
                    <Avatar initials={m.i} size={24} />
                    <span style={{ fontSize: 12, color: C.ink, flex: 1 }}>{m.n}</span>
                    <span style={{ fontSize: 10, color: C.muted }}>Month {m.pos}</span>
                  </div>
                ))}
              </div>
            )}

            <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 8 }}>Member agreement</div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 8, lineHeight: 1.5 }}>
              Each member must confirm they agree to the circle terms, contribution amount, and payout {payoutMethod === "fixed" ? "order" : "method"}.
              Qudi sends a USSD prompt to each member's phone for confirmation.
            </div>

            {memberOrder.map((m, idx) => (
              <div key={m.i} onClick={() => toggleAgree(idx)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: m.agreed ? C.greenBg : C.white, borderRadius: 10, border: `0.5px solid ${m.agreed ? C.green : C.border}`, marginBottom: 6, cursor: "pointer" }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, border: `1.5px solid ${m.agreed ? C.green : C.border}`, background: m.agreed ? C.green : C.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: C.white, fontWeight: 700 }}>
                  {m.agreed ? "✓" : ""}
                </div>
                <Avatar initials={m.i} size={28} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.ink }}>{m.n}</div>
                  <div style={{ fontSize: 10, color: m.agreed ? C.greenTx : C.muted }}>
                    {m.agreed ? "Agreed to terms ✓" : "Awaiting confirmation via USSD"}
                  </div>
                </div>
                {payoutMethod === "fixed" && (
                  <div style={{ fontSize: 10, color: C.muted, background: C.cream, padding: "2px 6px", borderRadius: 4 }}>#{m.pos}</div>
                )}
              </div>
            ))}

            <div style={{ background: allAgreed ? C.greenBg : C.amberBg, borderRadius: 10, padding: "10px 14px", border: `0.5px solid ${allAgreed ? C.green : C.gold}`, marginTop: 12, marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: allAgreed ? C.greenTx : C.amber }}>
                {allAgreed ? "All members agreed — ready to launch!" : `${memberOrder.filter(m => m.agreed).length} of ${memberOrder.length} members agreed`}
              </div>
              <div style={{ fontSize: 10, color: allAgreed ? C.greenTx : C.amber, marginTop: 2 }}>
                {allAgreed ? "Tap below to start the circle. First collection begins immediately." : "Tap each member to simulate their USSD agreement."}
              </div>
            </div>

            <Btn primary onClick={() => allAgreed ? onNav("circleDetail") : null} style={{ opacity: allAgreed ? 1 : 0.5 }}>
              {allAgreed ? "Launch circle →" : "Waiting for all members..."}
            </Btn>
          </>
        )}
      </div>
    </div>
  );
}

function SimpleScreen({ title, onBack, onNav, activeNav, children }) {
  return (
    <div style={{ background: C.cream, minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <Header title={title} onBack={onBack} />
      <div style={{ flex: 1, padding: "12px 16px" }}>{children}</div>
      <NavBar active={activeNav} onNav={onNav} />
    </div>
  );
}

// ===== MAIN APP =====
export default function QudiPrototype() {
  const [screen, setScreen] = useState("splash");
  const [history, setHistory] = useState(["splash"]);

  const nav = (s) => {
    setHistory(prev => [...prev, s]);
    setScreen(s);
  };

  const back = () => {
    if (history.length > 1) {
      const newHist = history.slice(0, -1);
      setHistory(newHist);
      setScreen(newHist[newHist.length - 1]);
    }
  };

  const screenMap = {
    splash: <SplashScreen onNav={nav} />,
    dashboard: <DashboardScreen onNav={nav} />,
    circleDetail: <CircleDetailScreen onNav={nav} />,
    collectDues: <CollectDuesScreen onNav={nav} />,
    liveCollection: <LiveCollectionScreen onNav={nav} />,
    sendPayout: <SendPayoutScreen onNav={nav} />,
    payoutSuccess: <PayoutSuccessScreen onNav={nav} />,
    createCircle: <CreateCircleScreen onNav={nav} />,
    register: (() => {
      const [regStep, setRegStep] = useState(1);
      const [country, setCountry] = useState(null);
      const [tcAgreed, setTcAgreed] = useState(false);
      const idSystems = {
        gh: { flag:"GH",flagBg:"#006B3F",flagFg:"#FCD116",label:"Ghana",
          ids:[{name:"Ghana Card (GHA-XXXXXXXXXX)",desc:"National ID verified via NIA.",tag:"Primary",tagBg:C.greenBg,tagFg:C.greenTx},{name:"Voter's ID (fallback)",desc:"Lower trust. Limited to GHS 500 circles.",tag:"Fallback",tagBg:C.amberBg,tagFg:C.amberTx}],
          payment:"MTN MoMo number",paymentDesc:"We'll send a USSD prompt (*170#) to verify.",paymentPH:"024 XXX XXXX",note:"Name must match Ghana Card and MoMo registration.",currency:"GHS"},
        uk: { flag:"UK",flagBg:"#012169",flagFg:"#FFF",label:"United Kingdom",
          ids:[{name:"UK passport",desc:"Photo page verified via Onfido.",tag:"Primary",tagBg:C.greenBg,tagFg:C.greenTx},{name:"UK driving licence",desc:"Front + back. Photo and address verified.",tag:"Primary",tagBg:C.greenBg,tagFg:C.greenTx},{name:"BRP (residence permit)",desc:"Biometric permit for non-UK nationals.",tag:"Accepted",tagBg:C.tealBg,tagFg:C.tealTx},{name:"Ghana Card (optional)",desc:"Links UK + Ghana identity. Highest trust.",tag:"Boost",tagBg:C.amberBg,tagFg:C.amberTx}],
          payment:"UK bank account",paymentDesc:"Connect via Open Banking. GBP converted to GHS.",paymentPH:"Connect bank account",note:"Bank account name must match passport. GBP\u2192GHS rate locks per cycle.",currency:"GBP \u2192 GHS"},
        ng: { flag:"NG",flagBg:"#008751",flagFg:"#FFF",label:"Nigeria",
          ids:[{name:"NIN (National ID Number)",desc:"11-digit NIN verified via NIMC biometrics.",tag:"Primary",tagBg:C.greenBg,tagFg:C.greenTx},{name:"BVN (Bank Verification)",desc:"Cross-references with NIN.",tag:"Accepted",tagBg:C.tealBg,tagFg:C.tealTx}],
          payment:"Mobile money / Bank",paymentDesc:"MTN MoMo, OPay, or bank transfer.",paymentPH:"080 XXX XXXX",note:"Name on NIN must match mobile money registration.",currency:"NGN"},
      };
      const sys = country ? idSystems[country] : null;
      return (
        <div style={{ background:C.cream,minHeight:"100%",display:"flex",flexDirection:"column" }}>
          <Header title="Create your account" onBack={() => regStep>1?setRegStep(regStep-1):nav("splash")} />
          <div style={{ display:"flex",gap:0,padding:"8px 16px 16px" }}>
            {["Country","Identity","Terms","Verify"].map((s,i) => (
              <div key={s} style={{ display:"flex",alignItems:"center",flex:1 }}>
                <div style={{ width:22,height:22,borderRadius:"50%",background:i<regStep?C.gold:C.border,fontSize:10,fontWeight:700,color:i<regStep?C.ink:C.muted,display:"flex",alignItems:"center",justifyContent:"center" }}>{i+1}</div>
                <span style={{ fontSize:9,color:i===regStep-1?C.goldText:C.muted,marginLeft:3,fontWeight:i===regStep-1?600:400 }}>{s}</span>
                {i<3 && <div style={{ flex:1,height:2,background:i<regStep-1?C.gold:C.border,margin:"0 4px" }} />}
              </div>
            ))}
          </div>
          <div style={{ flex:1,padding:"0 16px 16px",overflowY:"auto" }}>
            {regStep===1 && (<>
              <div style={{ textAlign:"center",marginBottom:16 }}>
                <div style={{ width:48,height:48,borderRadius:12,background:C.gold,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:26,fontWeight:700,color:C.ink }}>A</div>
                <div style={{ fontSize:14,fontWeight:600,color:C.ink,marginTop:8 }}>Where are you based?</div>
                <div style={{ fontSize:12,color:C.muted,marginTop:2 }}>This determines which IDs we accept and how you pay</div>
              </div>
              {Object.entries(idSystems).map(([key,s]) => (
                <div key={key} onClick={() => setCountry(key)} style={{ background:C.white,borderRadius:12,padding:"12px 14px",border:country===key?`2px solid ${C.gold}`:`0.5px solid ${C.border}`,marginBottom:8,cursor:"pointer",display:"flex",alignItems:"center",gap:10 }}>
                  <div style={{ width:36,height:36,borderRadius:8,background:s.flagBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:600,color:s.flagFg }}>{s.flag}</div>
                  <div style={{ flex:1 }}><div style={{ fontSize:14,fontWeight:500,color:C.ink }}>{s.label}</div><div style={{ fontSize:11,color:C.muted }}>{s.ids[0].name}</div></div>
                  {country===key && <div style={{ width:22,height:22,borderRadius:"50%",background:C.gold,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:C.ink }}>\u2713</div>}
                </div>
              ))}
              {["Full name (as on ID document)","Phone number"].map(f => (
                <div key={f} style={{ background:C.white,borderRadius:10,padding:"10px 14px",border:`0.5px solid ${C.border}`,marginBottom:10,minHeight:48 }}>
                  <div style={{ fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:0.5 }}>{f}</div>
                  <div style={{ fontSize:14,color:C.hint,marginTop:4 }}>Enter {f.toLowerCase()}</div>
                </div>
              ))}
              <Btn primary onClick={() => country?setRegStep(2):null} style={{ opacity:country?1:0.5 }}>{country?`Next: Verify ${sys?.label} identity \u2192`:"Select your country first"}</Btn>
            </>)}
            {regStep===2 && sys && (<>
              <div style={{ fontSize:15,fontWeight:600,color:C.ink,marginBottom:4 }}>Verify your identity</div>
              <div style={{ fontSize:12,color:C.muted,marginBottom:4 }}>Registered in: {sys.label}</div>
              <div style={{ background:C.amberBg,borderRadius:8,padding:"8px 12px",border:`0.5px solid ${C.gold}`,marginBottom:12,fontSize:11,color:C.amber,lineHeight:1.5 }}>Different countries, same trust standard. Every member is verified.</div>
              {sys.ids.map((id,i) => (
                <div key={i} style={{ background:C.white,borderRadius:10,padding:"10px 12px",border:i===0?`2px solid ${C.gold}`:`0.5px solid ${C.border}`,marginBottom:6 }}>
                  <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start" }}>
                    <div style={{ fontSize:13,fontWeight:600,color:C.ink }}>{id.name}</div>
                    <span style={{ fontSize:9,fontWeight:500,padding:"2px 6px",borderRadius:4,background:id.tagBg,color:id.tagFg }}>{id.tag}</span>
                  </div>
                  <div style={{ fontSize:11,color:C.muted,marginTop:2,lineHeight:1.5 }}>{id.desc}</div>
                </div>
              ))}
              <div style={{ background:C.white,borderRadius:10,padding:12,border:`0.5px solid ${C.border}`,marginTop:8,marginBottom:12,textAlign:"center" }}>
                <div style={{ fontSize:13,fontWeight:500,color:C.ink }}>+ Selfie liveness check</div>
                <div style={{ fontSize:11,color:C.muted }}>Required for all countries</div>
              </div>
              <Btn primary onClick={() => setRegStep(3)}>Scan document + take selfie \u2192</Btn>
            </>)}
            {regStep===3 && sys && (<>
              <div style={{ fontSize:15,fontWeight:600,color:C.ink,marginBottom:4 }}>How Qudi protects your money</div>
              <div style={{ fontSize:12,color:C.muted,marginBottom:10 }}>Read and agree before creating your account.</div>
              {[{icon:"\ud83d\udd12",title:"Your money is in escrow",text:"Contributions go into a secure account \u2014 not anyone\u2019s personal wallet."},{icon:"\ud83e\udea3",title:"Every member is verified",text:country==="uk"?"UK passport/licence + selfie via Onfido.":country==="ng"?"NIN + selfie via NIMC.":"Ghana Card + MoMo name match + NIA check."},{icon:"\ud83e\udd1d",title:"Guarantors are checked",text:"Must have funds, can\u2019t be in your circle, can\u2019t share your phone."},{icon:"\ud83d\udee1\ufe0f",title:"Payouts are double-checked",text:country==="uk"?"Bank verified via Open Banking. GBP\u2192GHS at locked rates.":"MoMo wallet verified, SIM swap detected, PIN required."},{icon:"\ud83d\udcdd",title:"Everything is recorded",text:"Every payment has a timestamp and reference number."},{icon:"\u2139\ufe0f",title:"What Qudi cannot do",text:"We cannot guarantee every member pays on time."}].map((s,i) => (
                <div key={i} style={{ background:C.white,borderRadius:10,padding:"10px 12px",border:`0.5px solid ${C.border}`,marginBottom:5 }}>
                  <div style={{ display:"flex",gap:8,alignItems:"flex-start" }}>
                    <span style={{ fontSize:16,flexShrink:0 }}>{s.icon}</span>
                    <div><div style={{ fontSize:13,fontWeight:600,color:C.ink }}>{s.title}</div><div style={{ fontSize:11,color:C.muted,lineHeight:1.5,marginTop:2 }}>{s.text}</div></div>
                  </div>
                </div>
              ))}
              <div onClick={() => setTcAgreed(!tcAgreed)} style={{ display:"flex",alignItems:"flex-start",gap:10,padding:"10px 0",cursor:"pointer" }}>
                <div style={{ width:22,height:22,borderRadius:6,border:`1.5px solid ${tcAgreed?C.green:C.border}`,background:tcAgreed?C.green:C.white,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:C.white,fontWeight:700,flexShrink:0 }}>{tcAgreed?"\u2713":""}</div>
                <div style={{ fontSize:12,color:C.ink,lineHeight:1.5 }}>I understand how Qudi protects my money and agree to the terms.</div>
              </div>
              <Btn primary onClick={() => tcAgreed?setRegStep(4):null} style={{ opacity:tcAgreed?1:0.5 }}>{tcAgreed?"I agree \u2014 continue \u2192":"Read and agree to continue"}</Btn>
            </>)}
            {regStep===4 && sys && (<>
              <div style={{ fontSize:15,fontWeight:600,color:C.ink,marginBottom:4 }}>{sys.payment}</div>
              <div style={{ fontSize:12,color:C.muted,marginBottom:12,lineHeight:1.5 }}>{sys.paymentDesc}</div>
              <div style={{ background:C.white,borderRadius:10,padding:"10px 14px",border:`0.5px solid ${C.gold}`,marginBottom:10 }}>
                <div style={{ fontSize:11,color:C.goldText,textTransform:"uppercase" }}>{sys.payment}</div>
                <div style={{ fontSize:14,color:C.hint,marginTop:4 }}>{sys.paymentPH}</div>
              </div>
              <div style={{ background:C.amberBg,borderRadius:8,padding:"8px 12px",border:`0.5px solid ${C.gold}`,marginBottom:8,fontSize:11,color:C.amber,lineHeight:1.5 }}>{sys.note}</div>
              {["Identity verified","Selfie liveness passed","Fraud terms accepted"].map(s => (
                <div key={s} style={{ background:C.greenBg,borderRadius:8,padding:"8px 12px",border:`0.5px solid ${C.green}`,marginBottom:6,fontSize:12,fontWeight:500,color:C.greenTx }}>{s}</div>
              ))}
              <div style={{ fontSize:11,color:C.muted,textAlign:"center",margin:"8px 0" }}>Currency: {sys.currency}</div>
              <div style={{ fontSize:12,color:C.muted,textAlign:"center",marginBottom:8 }}>Set up a 4-digit PIN</div>
              <div style={{ display:"flex",justifyContent:"center",gap:10,marginBottom:16 }}>
                {[0,1,2,3].map(i => <div key={i} style={{ width:44,height:48,borderRadius:8,background:C.white,border:`0.5px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,color:C.ink }}>\u25cf</div>)}
              </div>
              <Btn primary onClick={() => nav("dashboard")}>Create account</Btn>
            </>)}
          </div>
        </div>
      );
    })(),
    notifications: <SimpleScreen title="Notifications" onBack={() => nav("dashboard")} onNav={nav} activeNav={0}>
      {[{ t: "Payment failed — Ama Osei", d: "Guarantor auto-charged GHS 200", time: "10 min ago", icon: "!", iconBg: C.redBg, iconFg: C.red },
        { t: "Payout sent — Yaw Darko", d: "GHS 1,960 via MoMo", time: "2 hours ago", icon: "✓", iconBg: C.greenBg, iconFg: C.green },
        { t: "Insurance claim under review", d: "GLICO reviewing CLM-A3F8", time: "Yesterday", icon: "🛡", iconBg: C.tealBg, iconFg: C.teal },
        { t: "Guarantor accepted", d: "Kwabena Asante for Kwame Boateng", time: "Yesterday", icon: "🤝", iconBg: C.amberBg, iconFg: C.amber },
      ].map((n, i) => (
        <div key={i} style={{ background: i < 2 ? "#FFFCF5" : C.white, borderRadius: 10, padding: "10px 12px", border: `0.5px solid ${C.border}`, marginBottom: 6, borderLeft: i < 2 ? `3px solid ${C.gold}` : "none", cursor: "pointer" }} onClick={() => nav("circleDetail")}>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: n.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{n.icon}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{n.t}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{n.d}</div>
              <div style={{ fontSize: 10, color: C.hint, marginTop: 4 }}>{n.time}</div>
            </div>
          </div>
        </div>
      ))}
    </SimpleScreen>,
    history: <SimpleScreen title="History" onBack={() => nav("dashboard")} onNav={nav} activeNav={0}>
      <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
        {["All", "Collections", "Payouts", "Insurance"].map((f, i) => (
          <span key={f} style={{ padding: "4px 10px", borderRadius: 15, background: i === 0 ? C.ink : C.white, color: i === 0 ? C.cream : C.muted, fontSize: 11, fontWeight: 500, border: i > 0 ? `0.5px solid ${C.border}` : "none" }}>{f}</span>
        ))}
      </div>
      {[{ n: "Kofi Mensah", d: "Contribution", a: "+GHS 200", c: C.green },
        { n: "Yaw Darko", d: "Payout · Cycle 2", a: "−GHS 1,960", c: C.gold },
        { n: "Ama Osei", d: "Insurance premium", a: "−GHS 5", c: C.teal },
        { n: "Ama Osei", d: "Payment failed", a: "−GHS 200", c: C.red },
      ].map((tx, i) => (
        <div key={i} style={{ background: C.white, borderRadius: 10, padding: "10px 12px", border: `0.5px solid ${C.border}`, marginBottom: 6, borderLeft: `3px solid ${tx.c}` }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{tx.n}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{tx.d}</div>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: tx.c }}>{tx.a}</div>
          </div>
        </div>
      ))}
    </SimpleScreen>,
    memberProfile: <SimpleScreen title="Member profile" onBack={() => nav("circleDetail")} onNav={nav} activeNav={1}>
      <div style={{ textAlign: "center", marginBottom: 12 }}>
        <Avatar initials="AO" size={56} />
        <div style={{ fontSize: 18, fontWeight: 700, color: C.ink, marginTop: 8 }}>Ama Osei</div>
        <div style={{ fontSize: 12, color: C.muted }}>0244112233 · Payout #6</div>
        <div style={{ marginTop: 6 }}>
          <Badge text="PAYMENT FAILED" bg={C.redBg} color={C.red} />
          <Badge text="CLAIM ACTIVE" bg={C.tealBg} color={C.teal} />
        </div>
      </div>

      <TrustBadge score={62} size="large" />

      <div style={{ background: C.white, borderRadius: 10, padding: 12, border: `0.5px solid ${C.border}`, marginTop: 8, marginBottom: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.ink, marginBottom: 6 }}>Identity verification</div>
        {[
          { label: "Ghana Card", value: "GHA-XXX-XXX-4233", status: "Verified", ok: true },
          { label: "MoMo number", value: "024-411-2233 (MTN)", status: "Verified", ok: true },
          { label: "Selfie match", value: "Matches Ghana Card", status: "Passed", ok: true },
          { label: "Device", value: "Samsung Galaxy A14", status: "Bound", ok: true },
          { label: "Active circles", value: "2 of 3 max", status: "Within limit", ok: true },
        ].map((v, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "3px 0", fontSize: 11 }}>
            <span style={{ color: C.muted }}>{v.label}</span>
            <span style={{ color: v.ok ? C.green : C.red, fontWeight: 500 }}>{v.status}</span>
          </div>
        ))}
      </div>

      <div style={{ background: C.white, borderRadius: 10, padding: 12, border: `0.5px solid ${C.border}`, marginBottom: 8 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>Payment status</div>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.red, marginTop: 4 }}>Cycle 3 · GHS 200 · Failed</div>
        <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>3 MoMo retries exhausted · Guarantor auto-charged at 10:00 AM</div>
        <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>Audit: TXN-8F2B · SHA-256: a3f8b2d1...</div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <div style={{ flex: 1, background: C.tealBg, borderRadius: 10, padding: 10, border: `0.5px solid ${C.teal}` }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: C.teal }}>Insurance</div>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.ink, marginTop: 4 }}>GLICO Life Ghana</div>
          <div style={{ fontSize: 10, color: C.teal }}>GHS 5.00 / cycle</div>
        </div>
        <div style={{ flex: 1, background: C.amberBg, borderRadius: 10, padding: 10, border: `0.5px solid ${C.gold}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: C.amber }}>Guarantor</div>
            <span style={{ fontSize: 8, padding: "1px 4px", borderRadius: 3, background: C.gold, color: C.ink }}>Optional</span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.ink, marginTop: 4 }}>Ato Mensah</div>
          <div style={{ fontSize: 10, color: C.red }}>TRIGGERED</div>
        </div>
      </div>

      <div style={{ background: C.white, borderRadius: 10, padding: 12, border: `0.5px solid ${C.border}`, marginTop: 8, marginBottom: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.ink, marginBottom: 4 }}>Guarantor settings</div>
        <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.5, marginBottom: 8 }}>This circle allows optional guarantors. Members can add or remove a guarantor at any time. Having a guarantor increases your trust score.</div>
        <div style={{ display: "flex", gap: 6 }}>
          <div style={{ flex: 1, padding: "8px 0", borderRadius: 8, textAlign: "center", fontSize: 11, fontWeight: 500, background: C.gold, color: C.ink }}>Has guarantor</div>
          <div style={{ flex: 1, padding: "8px 0", borderRadius: 8, textAlign: "center", fontSize: 11, fontWeight: 500, background: C.white, color: C.muted, border: `0.5px solid ${C.border}` }}>Remove guarantor</div>
        </div>
        <div style={{ fontSize: 10, color: C.muted, marginTop: 6, lineHeight: 1.4 }}>Removing a guarantor reduces trust score by ~15 points. Other members will be notified.</div>
      </div>

      <div style={{ background: C.white, borderRadius: 10, padding: 12, border: `0.5px solid ${C.border}`, marginTop: 8, marginBottom: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.ink, marginBottom: 6 }}>Audit trail (last 5 events)</div>
        {[
          { time: "Mar 19, 10:00", event: "Guarantor Ato Mensah auto-charged GHS 200" },
          { time: "Mar 19, 09:57", event: "MoMo retry #3 failed — insufficient funds" },
          { time: "Mar 19, 09:54", event: "MoMo retry #2 failed" },
          { time: "Mar 19, 09:50", event: "MoMo collection request sent" },
          { time: "Mar 15, 14:20", event: "Insurance claim CLM-A3F8 filed — hospitalisation" },
        ].map((e, i) => (
          <div key={i} style={{ display: "flex", gap: 6, padding: "3px 0", fontSize: 10, borderBottom: i < 4 ? `0.5px solid ${C.cream}` : "none" }}>
            <span style={{ color: C.muted, minWidth: 80 }}>{e.time}</span>
            <span style={{ color: C.ink }}>{e.event}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 8 }}><Btn primary onClick={() => nav("circleDetail")}>Contact member</Btn></div>
    </SimpleScreen>,
    insurance: <SimpleScreen title="Add insurance" onBack={() => nav("circleDetail")} onNav={nav} activeNav={2}>
      <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>Selected provider:</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <div style={{ flex: 1, background: C.ink, borderRadius: 10, padding: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.cream }}>GLICO Life Ghana</div>
          <div style={{ fontSize: 10, color: C.goldText }}>2.5% · 5 biz day TAT</div>
        </div>
        <div style={{ flex: 1, background: C.white, borderRadius: 10, padding: 10, border: `0.5px solid ${C.border}` }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: C.muted }}>Enterprise Life</div>
          <div style={{ fontSize: 10, color: C.muted }}>2.2% · 3-7 biz days</div>
        </div>
      </div>
      <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>Select coverage:</div>
      {[{ n: "Contribution protection", d: "2.5% · GHS 5/cycle", sel: true }, { n: "Life cover", d: "1.5% · GHS 3/cycle", sel: false }, { n: "Hardship relief", d: "3.0% · GHS 6/cycle", sel: false }].map((c, i) => (
        <div key={i} style={{ background: c.sel ? C.tealBg : C.white, borderRadius: 10, padding: 12, border: `0.5px solid ${c.sel ? C.teal : C.border}`, marginBottom: 6, cursor: "pointer" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: c.sel ? C.tealTx : C.ink }}>🛡 {c.n}</div>
          <div style={{ fontSize: 11, color: c.sel ? C.tealTx : C.muted }}>{c.d}</div>
        </div>
      ))}
      <div style={{ margin: "12px 0", background: C.ink, borderRadius: 12, padding: 12, textAlign: "center" }}>
        <div style={{ fontSize: 9, color: C.hint, textTransform: "uppercase", letterSpacing: 1 }}>Premium summary</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.gold }}>GHS 5.00 / cycle</div>
        <div style={{ fontSize: 10, color: C.hint }}>Auto-deducted via MoMo</div>
      </div>
      <Btn primary onClick={() => nav("circleDetail")}>Enroll Kofi Mensah</Btn>
    </SimpleScreen>,
    guarantor: <SimpleScreen title="Guarantor consent" onBack={() => nav("dashboard")} onNav={nav} activeNav={3}>
      <div style={{ fontSize: 12, color: C.muted, marginBottom: 12 }}>Awaiting Kwabena Asante · 0244889900</div>
      <div style={{ background: C.ink, borderRadius: 16, padding: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: C.gold, textAlign: "center" }}>MTN Mobile Money</div>
        <div style={{ fontSize: 11, color: C.hint, textAlign: "center", marginBottom: 8 }}>*170#</div>
        <div style={{ fontSize: 12, color: C.hint, lineHeight: 1.6 }}>
          Qudi: Kwame Boateng nominated you as guarantor for Kantamanto Traders (GHS 200/cycle). You agree to pay up to GHS 200 if Kwame misses any contribution.
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.gold, marginTop: 12 }}>1. Accept guarantee</div>
        <div style={{ fontSize: 12, color: C.hint }}>2. Decline</div>
      </div>
      <div style={{ background: C.amberBg, borderRadius: 10, padding: 12, border: `0.5px solid ${C.gold}`, marginBottom: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.amber }}>⏳ Awaiting guarantor approval</div>
        <div style={{ fontSize: 11, color: C.amber }}>USSD sent · Expires in: 35:42:18</div>
      </div>
      <Btn onClick={() => nav("dashboard")} style={{ background: C.ink, color: C.hint }}>Cancel request</Btn>
    </SimpleScreen>,
    settings: <SimpleScreen title="Settings" onBack={() => nav("dashboard")} onNav={nav} activeNav={4}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, background: C.white, borderRadius: 12, padding: 12, border: `0.5px solid ${C.border}` }}>
        <Avatar initials="AA" size={44} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>Akosua Asante</div>
          <div style={{ fontSize: 11, color: C.muted }}>0241234567 · MTN MoMo verified</div>
        </div>
        <span style={{ fontSize: 12, color: C.goldText, fontWeight: 500 }}>Edit →</span>
      </div>
      {[
        { title: "Account", items: ["Phone number", "Language", "Currency (GHS/GBP)"] },
        { title: "Notifications", items: ["Payment reminders", "Collection alerts"] },
        { title: "Security", items: ["Change PIN", "Biometric login"] },
        { title: "About", items: ["Help & support", "Terms of service", "Version 2.0.1"] },
      ].map(group => (
        <div key={group.title}>
          <div style={{ fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: 0.5, margin: "12px 0 6px" }}>{group.title}</div>
          {group.items.map(item => (
            <div key={item} style={{ background: C.white, padding: "10px 12px", border: `0.5px solid ${C.border}`, marginBottom: -0.5, display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
              <span style={{ fontSize: 13, color: C.ink }}>{item}</span>
              <span style={{ color: C.hint }}>›</span>
            </div>
          ))}
        </div>
      ))}
      <div style={{ marginTop: 16 }}><Btn onClick={() => nav("splash")} style={{ color: C.red, border: `0.5px solid ${C.red}` }}>Sign out</Btn></div>
    </SimpleScreen>,
  };

  return (
    <div style={{ maxWidth: 390, margin: "0 auto", height: 844, borderRadius: 32, overflow: "hidden", border: "0.5px solid var(--color-border-secondary)", position: "relative" }}>
      <div style={{ height: "100%", overflowY: "auto", overflowX: "hidden" }}>
        {screenMap[screen] || screenMap.dashboard}
      </div>
      <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", width: 134, height: 5, borderRadius: 3, background: "rgba(0,0,0,0.15)" }} />
    </div>
  );
}

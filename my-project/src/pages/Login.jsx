import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {
  const [tab, setTab] = useState("login");
  const [direction, setDirection] = useState(1);
  const navigate  = useNavigate();

  const [lEmail, setLEmail] = useState("");
  const [lPass,  setLPass]  = useState("");
  const [lShow,  setLShow]  = useState(false);
  const [lMsg,   setLMsg]   = useState(null);

  const [sName,  setSName]  = useState("");
  const [sEmail, setSEmail] = useState("");
  const [sPass,  setSPass]  = useState("");
  const [sConf,  setSConf]  = useState("");
  const [sShow,  setSShow]  = useState(false);
  const [sShow2, setSShow2] = useState(false);
  const [sMsg,   setSMsg]   = useState(null);

  const [fEmail, setFEmail] = useState("");
  const [fMsg,   setFMsg]   = useState(null);

  const TAB_ORDER = ["login", "signup", "forgot"];

  function switchTab(id) {
    const d = TAB_ORDER.indexOf(id) > TAB_ORDER.indexOf(tab) ? 1 : -1;
    setDirection(d);
    setTab(id);
    setLMsg(null); setSMsg(null); setFMsg(null);
  }

  async function login() {
    if (!lEmail || !lPass) return setLMsg({ t: "error", m: "⚠ Please fill in all fields." });
    if (!lEmail.includes("@")) return setLMsg({ t: "error", m: "⚠ Enter a valid email." });
    try {
      const { data } = await API.post("/auth/login", { email: lEmail, password: lPass });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user",  JSON.stringify(data.user));
      setLMsg({ t: "success", m: "✓ Login successful! Redirecting…" });
      setTimeout(() => navigate("/loading"), 900);
    } catch (err) {
      setLMsg({ t: "error", m: `⚠ ${err.response?.data?.msg || "Login failed"}` });
    }
  }

  async function signup() {
    if (!sName||!sEmail||!sPass||!sConf) return setSMsg({ t:"error", m:"⚠ Please fill in all fields." });
    if (!sEmail.includes("@")) return setSMsg({ t:"error", m:"⚠ Enter a valid email." });
    if (sPass.length < 6)      return setSMsg({ t:"error", m:"⚠ Password must be 6+ characters." });
    if (sPass !== sConf)       return setSMsg({ t:"error", m:"⚠ Passwords do not match." });
    try {
      const { data } = await API.post("/auth/signup", { name: sName, email: sEmail, password: sPass });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user",  JSON.stringify(data.user));
      setSMsg({ t:"success", m:"✓ Account created! Redirecting…" });
      setTimeout(() => navigate("/loading"), 900);
    } catch (err) {
      setSMsg({ t:"error", m:`⚠ ${err.response?.data?.msg || "Signup failed"}` });
    }
  }

  function forgotPass() {
    if (!fEmail)                return setFMsg({ t:"error", m:"⚠ Please enter your email." });
    if (!fEmail.includes("@"))  return setFMsg({ t:"error", m:"⚠ Enter a valid email." });
    setFMsg({ t:"success", m:"✓ Reset link sent! Check your inbox." });
  }

  const forms = { login: 0, signup: 1, forgot: 2 };

  return (
    <div style={S.page}>
      <div style={S.card}
        onMouseEnter={e => { e.currentTarget.style.boxShadow="0 0 60px rgba(255,0,0,0.5),0 0 120px rgba(255,0,0,0.2)"; e.currentTarget.style.borderColor="rgba(255,60,60,0.9)"; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow="0 0 40px rgba(255,0,0,0.1)"; e.currentTarget.style.borderColor="rgba(255,30,30,0.45)"; }}>

        <div style={S.cornerTL}/><div style={S.cornerBR}/>

        <div style={S.logo}>
          <span style={{fontSize:"2rem"}}>🔗</span>
          <h2 style={S.title}>URL Shield</h2>
          <p style={S.sub}>Malicious URL Detection System</p>
        </div>

        <div style={S.tabs}>
          {["login","signup"].map(t => (
            <button key={t} style={{...S.tab, ...(tab===t?S.tabActive:{})}} onClick={()=>switchTab(t)}>
              {t==="login"?"Sign In":"Sign Up"}
            </button>
          ))}
        </div>

        <div style={S.formsWrap}>
          {/* SIGN IN */}
          <FormSlide active={tab==="login"} direction={direction} entering={tab==="login"} >
            <Field label="Email"><input style={S.input} type="email" placeholder="you@email.com" value={lEmail} onChange={e=>setLEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&login()}/></Field>
            <Field label="Password">
              <div style={S.inputWrap}>
                <input style={{...S.input,paddingRight:38}} type={lShow?"text":"password"} placeholder="Enter password" value={lPass} onChange={e=>setLPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&login()}/>
                <button style={S.eye} onClick={()=>setLShow(v=>!v)}>{lShow?"🙈":"👁"}</button>
              </div>
            </Field>
            <div style={{display:"flex",justifyContent:"flex-end",marginTop:6}}>
              <span style={S.link} onClick={()=>switchTab("forgot")}>Forgot password?</span>
            </div>
            <button style={S.btn} onClick={login}>Sign In</button>
            {lMsg && <Msg type={lMsg.t}>{lMsg.m}</Msg>}
            <p style={S.bottom}>No account? <span style={S.link} onClick={()=>switchTab("signup")}>Sign up</span></p>
          </FormSlide>

          {/* SIGN UP */}
          <FormSlide active={tab==="signup"} direction={direction} entering={tab==="signup"}>
            <Field label="Name"><input style={S.input} type="text" placeholder="Your name" value={sName} onChange={e=>setSName(e.target.value)}/></Field>
            <Field label="Email"><input style={S.input} type="email" placeholder="you@email.com" value={sEmail} onChange={e=>setSEmail(e.target.value)}/></Field>
            <Field label="Password">
              <div style={S.inputWrap}>
                <input style={{...S.input,paddingRight:38}} type={sShow?"text":"password"} placeholder="Min 6 characters" value={sPass} onChange={e=>setSPass(e.target.value)}/>
                <button style={S.eye} onClick={()=>setSShow(v=>!v)}>{sShow?"🙈":"👁"}</button>
              </div>
            </Field>
            <Field label="Confirm Password">
              <div style={S.inputWrap}>
                <input style={{...S.input,paddingRight:38}} type={sShow2?"text":"password"} placeholder="Repeat password" value={sConf} onChange={e=>setSConf(e.target.value)}/>
                <button style={S.eye} onClick={()=>setSShow2(v=>!v)}>{sShow2?"🙈":"👁"}</button>
              </div>
            </Field>
            <button style={S.btn} onClick={signup}>Create Account</button>
            {sMsg && <Msg type={sMsg.t}>{sMsg.m}</Msg>}
            <p style={S.bottom}>Have account? <span style={S.link} onClick={()=>switchTab("login")}>Sign in</span></p>
          </FormSlide>

          {/* FORGOT */}
          <FormSlide active={tab==="forgot"} direction={direction} entering={tab==="forgot"}>
            <p style={{color:"#777",fontSize:"0.78rem",margin:"8px 0 4px"}}>Enter your email to receive a reset link.</p>
            <Field label="Email"><input style={S.input} type="email" placeholder="you@email.com" value={fEmail} onChange={e=>setFEmail(e.target.value)}/></Field>
            <button style={S.btn} onClick={forgotPass}>Send Reset Link</button>
            {fMsg && <Msg type={fMsg.t}>{fMsg.m}</Msg>}
            <p style={S.bottom}><span style={S.link} onClick={()=>switchTab("login")}>← Back to Sign In</span></p>
          </FormSlide>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');
        input { font-family: inherit; }
        input:focus { border-color: #ff2222 !important; outline: none; }
        input::placeholder { color: #2e2e2e; }
        .form-slide-enter { animation: slideIn 0.42s cubic-bezier(0.4,0,0.2,1) forwards; }
        @keyframes slideIn { from { opacity:0; transform:translateX(var(--from)); } to { opacity:1; transform:translateX(0); } }
      `}</style>
    </div>
  );
}

function FormSlide({ active, children, direction, entering }) {
  if (!active) return null;
  return (
    <div style={{ animation: `slideIn 0.42s cubic-bezier(0.4,0,0.2,1) forwards`, "--from": `${direction * 60}px` }}>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginTop: 10 }}>
      <label style={{ display:"block", color:"#888", fontSize:"0.76rem", marginBottom:3 }}>{label}</label>
      {children}
    </div>
  );
}

function Msg({ type, children }) {
  return (
    <div style={{ textAlign:"center", fontSize:"0.76rem", marginTop:10, padding:"8px", borderRadius:5,
      background: type==="error" ? "#1a0000" : "#0c0c1a",
      color:      type==="error" ? "#ff6666" : "#fff" }}>
      {children}
    </div>
  );
}

const S = {
  page      : { position:"relative", display:"flex", justifyContent:"center", alignItems:"center", minHeight:"100vh", background:"#060610", fontFamily:"'Share Tech Mono', monospace, Arial" },
  card      : { position:"relative", zIndex:2, background:"rgba(4,4,14,0.92)", border:"1px solid rgba(255,30,30,0.45)", borderRadius:10, padding:"24px 30px 28px", width:360, maxWidth:"95vw", backdropFilter:"blur(12px)", boxShadow:"0 0 40px rgba(255,0,0,0.1)", transition:"box-shadow 0.4s, border-color 0.4s", overflow:"hidden" },
  cornerTL  : { position:"absolute", top:-1, left:-1, width:18, height:18, borderTop:"2px solid #ff2222", borderLeft:"2px solid #ff2222", borderRadius:"10px 0 0 0" },
  cornerBR  : { position:"absolute", bottom:-1, right:-1, width:18, height:18, borderBottom:"2px solid #ff2222", borderRight:"2px solid #ff2222", borderRadius:"0 0 10px 0" },
  logo      : { textAlign:"center", marginBottom:10 },
  title     : { color:"#ff2222", textAlign:"center", fontSize:"1.4rem", letterSpacing:1, margin:"4px 0" },
  sub       : { color:"#555", textAlign:"center", fontSize:"0.73rem", margin:"4px 0 14px" },
  tabs      : { display:"flex", marginBottom:12 },
  tab       : { flex:1, background:"none", border:"none", borderBottom:"2px solid #1a1a1a", color:"#555", padding:8, fontSize:"0.88rem", cursor:"pointer", fontFamily:"inherit" },
  tabActive : { color:"#ff2222", borderBottom:"2px solid #ff2222" },
  formsWrap : { overflow:"hidden" },
  input     : { width:"100%", padding:"8px 12px", background:"#0c0c1a", border:"1px solid #1e1e1e", borderRadius:6, color:"#fff", fontSize:"0.88rem", boxSizing:"border-box", transition:"border-color 0.2s" },
  inputWrap : { position:"relative" },
  eye       : { position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", color:"#555", cursor:"pointer", fontSize:"0.85rem" },
  btn       : { width:"100%", marginTop:10, padding:10, background:"#cc0000", color:"#fff", border:"none", borderRadius:6, fontSize:"0.9rem", cursor:"pointer", fontFamily:"inherit", transition:"background 0.2s" },
  link      : { color:"#ff4444", cursor:"pointer", fontSize:"0.73rem", textDecoration:"none" },
  bottom    : { textAlign:"center", marginTop:8, color:"#444", fontSize:"0.74rem" },
};
import { useState, useEffect, useRef } from "react";

const DEFAULT_PRICING = {
  good:   { label: "Good",   tag: "3-Tab Shingle",        price: 350, description: "Reliable asphalt shingles with 20-year warranty",        color: "#b45309", bg: "#fef3c7", border: "#d97706" },
  better: { label: "Better", tag: "Architectural Shingle", price: 475, description: "Dimensional shingles with 30-year warranty",              color: "#1d4ed8", bg: "#dbeafe", border: "#3b82f6", popular: true },
  best:   { label: "Best",   tag: "Premium Designer",      price: 625, description: "Premium impact-resistant shingles with lifetime warranty", color: "#166534", bg: "#dcfce7", border: "#16a34a" },
};

const WASTE_FACTORS = [
  { value: 0.08, label: "8% — Simple Roof" },
  { value: 0.10, label: "10% — Standard" },
  { value: 0.12, label: "12% — Complex Roof" },
];

const ADMIN_PIN = "1234";
const WEB3FORMS_KEY = "0ff2e268-0cdd-49f4-a2c1-0fb22d317b62";

// Smart address suggestions for TX
function useAddressSuggestions(query) {
  const [suggestions, setSuggestions] = useState([]);
  const streets = ["Main", "Oak", "Elm", "Pine", "Maple", "Cedar", "Birch", "Ash", "Walnut", "Hickory", "Broadway", "Park", "First", "Second", "Third", "Fourth", "Fifth"];
  const cities = ["Beaumont", "Port Arthur", "Orange", "Nederland", "Groves", "Vidor", "Hardin", "Bridge City", "Silsbee"];
  
  useEffect(() => {
    if (query.length < 3) { setSuggestions([]); return; }
    const num = query.match(/\d+/)?.[0];
    const text = query.replace(/\d+/g, "").trim().toUpperCase();
    
    if (!num) { setSuggestions([]); return; }
    
    const matches = streets.filter(s => s.toUpperCase().includes(text)).slice(0, 3);
    const sug = matches.flatMap(st => 
      cities.map(c => `${num} ${st} St, ${c}, TX 77${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`)
    ).slice(0, 5);
    setSuggestions(sug);
  }, [query]);
  
  return suggestions;
}

const baseInput = (err) => ({
  width: "100%", padding: "12px 16px", borderRadius: 6,
  border: `2px solid ${err ? "#ef4444" : "#e5e7eb"}`,
  fontFamily: "'Barlow', sans-serif", fontSize: 15, color: "#111827",
  background: "#fff", outline: "none", boxSizing: "border-box", transition: "border-color 0.2s",
});

function FieldLabel({ children }) {
  return (
    
  );
}

function ErrMsg({ msg }) {
  return msg ?  : null;
}

function Spinner({ msg = "Calculating your quote…" }) {
  return (
    
    
  );
}

// ── Step 1: Lead form ────────────────────────────────────────────────────────
function Step1({ onSubmit }) {
  const [form, setForm] = useState({ address: "", sqft: "", name: "", email: "" });
  const [errors, setErrors] = useState({});
  const [showSug, setShowSug] = useState(false);
  const suggestions = useAddressSuggestions(form.address);
  const wrapRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setShowSug(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function set(k, v) { setForm(f => ({ ...f, [k]: v })); }

  function validate() {
    const e = {};
    if (!form.address.trim()) e.address = "Required";
    const sqft = parseInt(form.sqft);
    if (!form.sqft || isNaN(sqft) || sqft < 200 || sqft > 20000) e.sqft = "Enter a valid size (200–20,000 sq ft)";
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSubmit({ ...form, sqft: parseInt(form.sqft) });
  }

  const btn = { background: "linear-gradient(135deg, #b45309, #92400e)", color: "#fff", border: "none", borderRadius: 6, padding: "15px 0", fontFamily: "'Barlow Condensed', sans-serif", fontSize: 17, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", width: "100%", boxShadow: "0 4px 20px rgba(180,83,9,0.35)" };

  return (
    
        
        
      

      
              ))}
            
          )}
        

        
          
        

        

        

        
      

      
    
  );
}

// ──

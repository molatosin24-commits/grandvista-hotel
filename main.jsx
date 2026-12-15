import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, X, ChevronDown, Instagram, Facebook, MapPin, Phone, Mail, ArrowRight, Check, Sparkles } from 'lucide-react';
import './styles.css';

const rooms = [
  { name: 'Deluxe Room', price: '₦120,000', detail: 'A calm, generous retreat with thoughtful details and city views.', img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85', tag: 'MOST LOVED' },
  { name: 'Executive Suite', price: '₦190,000', detail: 'More room to unwind, with a separate lounge and elevated comfort.', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85', tag: 'MORE SPACE' },
  { name: 'Presidential Suite', price: '₦350,000', detail: 'An exceptional private sanctuary for an unforgettable stay.', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85', tag: 'SIGNATURE STAY' }
];
const experiences = [
  { title: 'The Grand Table', sub: 'A taste worth lingering over', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85', text: 'Seasonal flavours, thoughtful service and a setting made for good company.' },
  { title: 'Wellness & Stillness', sub: 'Make room to reset', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbeaae?auto=format&fit=crop&w=1100&q=85', text: 'Find a slower rhythm with restorative moments designed around you.' },
  { title: 'Meetings & Moments', sub: 'Gather beautifully', img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=85', text: 'Flexible spaces and attentive support for meaningful occasions.' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ arrival: '', departure: '', guests: '2 guests', room: 'Deluxe Room' });
  const nav = ['Stay', 'Dining', 'Experiences', 'Meetings', 'Our Story'];
  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return <div>
    <div className="topline"><span>VICTORIA ISLAND · LAGOS, NIGERIA</span><span className="topline-right">A PLACE TO ARRIVE. A REASON TO RETURN.</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
        <span className="brand-mark">G<span>V</span></span><span className="brand-copy"><b>GRANDVISTA</b><small>H O T E L</small></span>
      </a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        {nav.map((n, i) => <button key={n} onClick={() => go(['stay','dining','experiences','meetings','story'][i])}>{n}</button>)}
        <button className="mobile-book" onClick={() => go('booking')}>Make an enquiry <ArrowUpRight size={15}/></button>
      </nav>
      <button className="header-cta" onClick={() => go('booking')}>BOOK YOUR STAY <ArrowUpRight size={15}/></button>
      <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-image"></div><div className="hero-shade"></div>
        <div className="hero-content">
          <p className="eyebrow light"><span></span> THE ART OF A WELL-SPENT STAY</p>
          <h1>Make space<br/>for <em>something</em><br/>extraordinary.</h1>
          <p className="hero-desc">A considered city escape where warm hospitality, quiet luxury and the energy of Lagos come together.</p>
          <div className="hero-actions"><button className="gold-btn" onClick={() => go('stay')}>DISCOVER YOUR STAY <ArrowUpRight size={16}/></button><button className="text-btn" onClick={() => go('story')}>GET TO KNOW US <ArrowRight size={16}/></button></div>
        </div>
        <div className="hero-caption"><span>01 / 04</span><span>AN ADDRESS FOR THE EXCEPTIONAL</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="booking-strip" id="booking">
        <div className="booking-intro"><span className="eyebrow">YOUR STAY, YOUR WAY</span><h2>Begin with a date.</h2></div>
        <form className="booking-form" onSubmit={submit}>
          <label>ARRIVAL<input required type="date" value={form.arrival} onChange={e=>setForm({...form,arrival:e.target.value})}/></label>
          <label>DEPARTURE<input required type="date" min={form.arrival || undefined} value={form.departure} onChange={e=>setForm({...form,departure:e.target.value})}/></label>
          <label>GUESTS<select value={form.guests} onChange={e=>setForm({...form,guests:e.target.value})}><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option></select></label>
          <button className="navy-btn" type="submit">CHECK AVAILABILITY <ArrowUpRight size={16}/></button>
        </form>
        {sent && <div className="form-note"><Check size={16}/> Your enquiry details are ready. Availability is not confirmed yet; please contact the hotel team to complete your request.</div>}
      </section>

      <section className="intro section-pad" id="story">
        <div className="intro-left"><p className="eyebrow"><span></span> THE GRANDVISTA FEELING</p><h2>Luxury is not<br/>just where you stay.<br/><em>It is how you feel.</em></h2></div>
        <div className="intro-right"><p className="lead">At GrandVista, every detail is an invitation to settle in, slow down and experience Lagos from a more considered point of view.</p><p>From the welcome at our door to the final moments of your stay, we believe hospitality should feel effortless, personal and genuinely memorable.</p><button className="under-link" onClick={() => go('experiences')}>EXPLORE THE EXPERIENCE <ArrowUpRight size={15}/></button></div>
      </section>

      <section className="rooms-section section-pad" id="stay">
        <div className="section-heading"><div><p className="eyebrow"><span></span> REST, REIMAGINED</p><h2>Find your kind<br/>of <em>comfort.</em></h2></div><p className="section-note">Thoughtfully appointed spaces. Unhurried mornings. A little more room to be yourself.</p></div>
        <div className="room-grid">{rooms.map((r,i)=><article className="room-card" key={r.name}><div className="room-img"><img src={r.img} alt={r.name}/><span>{r.tag}</span></div><div className="room-info"><div><h3>{r.name}</h3><p>{r.detail}</p></div><div className="room-bottom"><span><small>FROM</small><b>{r.price}</b><small> / NIGHT</small></span><button aria-label={`Enquire about ${r.name}`} onClick={()=>{setForm({...form,room:r.name});go('booking')}}><ArrowUpRight/></button></div></div></article>)}</div>
        <p className="rate-note">Indicative demonstration rates. Confirm availability and final pricing directly with the hotel.</p>
      </section>

      <section className="quote-band"><div className="quote-bg"></div><div className="quote-content"><span className="quote-mark">“</span><h2>Come for the city.<br/><em>Stay for the feeling.</em></h2><p>YOUR LAGOS STORY STARTS HERE</p></div></section>

      <section className="experiences section-pad" id="experiences">
        <div className="section-heading"><div><p className="eyebrow"><span></span> MORE THAN A ROOM</p><h2>Make it a stay<br/>to <em>remember.</em></h2></div><p className="section-note">The best stays are made of moments. Discover the spaces and experiences that make yours distinct.</p></div>
        <div className="experience-grid">{experiences.map((x,i)=><article className="experience-card" key={x.title}><div className="experience-img"><img src={x.img} alt={x.title}/></div><p className="eyebrow">{x.sub}</p><h3>{x.title}</h3><p>{x.text}</p><button className="under-link" onClick={()=>go(i===0?'dining':'meetings')}>DISCOVER MORE <ArrowUpRight size={15}/></button></article>)}</div>
      </section>

      <section className="dining-band" id="dining"><div className="dining-photo"></div><div className="dining-copy"><p className="eyebrow light"><span></span> GATHER AROUND THE TABLE</p><h2>Good taste.<br/><em>Good company.</em></h2><p>At The Grand Table, every meal is an occasion to connect. Discover a welcoming dining experience shaped by flavour, freshness and thoughtful service.</p><div className="hours"><span>THE GRAND TABLE</span><b>Daily · 6:30 AM – 10:00 PM</b></div><button className="gold-btn" onClick={()=>go('contact')}>PLAN YOUR VISIT <ArrowUpRight size={16}/></button></div></section>

      <section className="meetings section-pad" id="meetings"><div className="meetings-copy"><p className="eyebrow"><span></span> TOGETHER, BEAUTIFULLY</p><h2>Bring people<br/>and ideas <em>together.</em></h2><p>From focused meetings to milestone celebrations, our spaces are designed to make every gathering feel considered. Tell us what you have in mind and our team can help shape the details.</p><button className="under-link" onClick={()=>go('contact')}>ENQUIRE ABOUT AN EVENT <ArrowUpRight size={15}/></button></div><div className="meetings-image"><img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85" alt="Elegant event space"/></div></section>

      <section className="contact-section" id="contact"><div className="contact-top"><div><p className="eyebrow light"><span></span> WE WOULD LOVE TO WELCOME YOU</p><h2>Your next chapter<br/>starts <em>at GrandVista.</em></h2></div><button className="gold-btn" onClick={()=>go('booking')}>MAKE AN ENQUIRY <ArrowUpRight size={16}/></button></div><div className="contact-details"><div><MapPin/><span><b>FIND US</b>18 Ocean View Drive, Victoria Island,<br/>Lagos, Nigeria</span></div><div><Phone/><span><b>CALL THE HOTEL</b>Contact details to be confirmed</span></div><div><Mail/><span><b>WRITE TO US</b>Email address to be confirmed</span></div></div></section>
    </main>

    <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">G<span>V</span></span><span className="brand-copy"><b>GRANDVISTA</b><small>H O T E L</small></span></a><p>Considered luxury. Genuine hospitality.</p><div className="footer-bottom"><span>© 2026 GRANDVISTA HOTEL. DEMONSTRATION WEBSITE.</span><span>PRIVACY · TERMS</span><span className="social"><Instagram/><Facebook/></span></div></footer>
    <button className="concierge" onClick={()=>alert('The AI Concierge will be connected here once the agent embed is ready.')}><Sparkles size={17}/> <span>ASK OUR CONCIERGE</span></button>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);

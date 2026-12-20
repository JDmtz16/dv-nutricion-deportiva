// ===== Íconos SVG (trazos de 24x24) y utilidades para dibujarlos =====
const ICONS={
 leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
 dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',
 apple:'<path d="M12 6.5c-1.5-1-3-1.4-4.5-1C4.6 6.3 3.5 9.6 4.4 13c.9 3.7 3.4 7 5.6 7 .8 0 1.3-.4 2-.4s1.2.4 2 .4c2.2 0 4.7-3.3 5.6-7 .9-3.4-.2-6.7-3.1-7.5-1.5-.4-3 0-4.5 1Z"/><path d="M12 6.5C12 4.5 13 3 15 2.5"/>',
 cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M8 2.5v4M16 2.5v4M3 10h18M8 14h2M14 14h2M8 17.5h2"/>',
 chev:'<path d="m9 6 6 6-6 6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6"/>',
 clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M9 10h6M9 14h6M9 17.5h4"/>',
 bars:'<path d="M4 20V14M9.3 20V10M14.7 20V6M20 20V3"/>',
 heart:'<path d="M12 20s-7.5-4.6-9-9.2C1.9 7.3 4 4 7.3 4c2 0 3.5 1.1 4.7 2.7C13.2 5.1 14.7 4 16.7 4 20 4 22.1 7.3 21 10.8 19.5 15.4 12 20 12 20Z"/>',
 cap:'<path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5Z"/><path d="M6 11.5v4.5c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9.5v5"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.3 4.6-4.8"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 insta:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
 pin:'<path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 send:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z"/>',
 tool:'<path d="M14.7 6.3a4 4 0 0 0 5.2 5.2L21 12.6l-.1.1a6 6 0 0 1-7.6 1.4l-6.7 6.7a2.1 2.1 0 0 1-3-3l6.7-6.7A6 6 0 0 1 11.6 3.6l.1-.1 1.1 1.1a4 4 0 0 0 1.9 1.7Z"/>',
 back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 phone:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.5l2.5 1.5M10 2.5h4M12 2.5V6M18.5 6.5l1.5-1.5"/>',
 scale:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8.5 9a5 5 0 0 1 7 0L13 11.5"/>',
 wa:'<path d="M3.5 20.5 5 16.3A8.5 8.5 0 1 1 8 19.2l-4.5 1.3Z"/><path d="M9 8.6c.2-.5.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.5 2.4.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.2.1.4.3.3.6 0 .9-.7 1.7-1.6 1.8-.6.1-1.8-.1-3.4-1.1-1.7-1.1-2.9-2.6-3.3-3.6-.4-.9-.2-1.7.1-2.2Z" fill="currentColor" stroke="none"/>'
};
const ic=(n,s='')=>`<svg class="i" ${s} viewBox="0 0 24 24">${ICONS[n]}</svg>`;
const fill=()=>{
 document.querySelectorAll('svg[data-i]').forEach(s=>{s.setAttribute('viewBox','0 0 24 24');s.innerHTML=ICONS[s.dataset.i];s.removeAttribute('data-i')});
 document.querySelectorAll('svg.wa-i').forEach(s=>{s.setAttribute('viewBox','0 0 24 24');s.innerHTML=ICONS.wa;s.classList.remove('wa-i')});
};

// ===== Utilidades compartidas =====
const waUrl=msg=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

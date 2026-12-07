(function () {
  "use strict";

  /* ========================================================================
     1. 原創方塊風格第一身 SVG 插圖庫（純內嵌幾何色塊，離線可用、放大不失真）
     ======================================================================== */
  var ILLUSTRATIONS = {
    hero_hk: '<svg viewBox="0 0 220 140" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="220" height="140" fill="#BAE6FD"/>'
      + '<rect x="174" y="14" width="24" height="24" rx="4" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="16" y="22" width="38" height="12" rx="4" fill="#FFFFFF"/>'
      + '<rect x="88" y="14" width="44" height="12" rx="4" fill="#FFFFFF"/>'
      + '<rect x="12" y="42" width="42" height="58" fill="#EF4444" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="18" y="48" width="30" height="10" fill="#FFFFFF"/>'
      + '<rect x="64" y="28" width="46" height="72" fill="#2563EB" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="72" y="38" width="10" height="10" fill="#FEF08A"/>'
      + '<rect x="90" y="38" width="10" height="10" fill="#FEF08A"/>'
      + '<rect x="72" y="56" width="10" height="10" fill="#FEF08A"/>'
      + '<rect x="90" y="56" width="10" height="10" fill="#FEF08A"/>'
      + '<rect x="120" y="46" width="42" height="54" fill="#16A34A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="128" y="54" width="26" height="10" fill="#FFFFFF"/>'
      + '<rect x="170" y="52" width="38" height="48" fill="#F59E0B" stroke="#0F172A" stroke-width="3"/>'
      + '<polygon points="0,100 220,100 220,140 0,140" fill="#94A3B8"/>'
      + '<polygon points="62,100 158,100 194,140 26,140" fill="#475569"/>'
      + '<polygon points="88,104 132,104 138,112 82,112" fill="#FACC15"/>'
      + '<polygon points="78,120 142,120 150,130 70,130" fill="#FFFFFF"/>'
      + '<rect x="10" y="106" width="34" height="26" rx="6" fill="#FEF08A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="23" y="112" width="8" height="14" fill="#DC2626"/>'
      + '</svg>',

    facility_mtr: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="160" height="120" rx="10" fill="#F1F5F9"/>'
      + '<rect x="14" y="16" width="132" height="88" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="16" y="18" width="128" height="26" fill="#C8102E"/>'
      + '<rect x="64" y="23" width="32" height="16" fill="#FFFFFF"/>'
      + '<rect x="68" y="27" width="24" height="8" fill="#C8102E"/>'
      + '<rect x="26" y="54" width="44" height="50" fill="#CBD5E1" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="32" y="60" width="32" height="24" fill="#38BDF8"/>'
      + '<rect x="84" y="58" width="16" height="46" fill="#64748B" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="120" y="58" width="16" height="46" fill="#64748B" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="100" y="74" width="20" height="12" fill="#EF4444"/>'
      + '<rect x="88" y="62" width="8" height="8" fill="#FACC15"/>'
      + '</svg>',

    facility_post_office: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="160" height="120" rx="10" fill="#ECFDF5"/>'
      + '<rect x="16" y="22" width="86" height="82" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="18" y="24" width="82" height="22" fill="#15803D"/>'
      + '<rect x="30" y="54" width="58" height="32" fill="#FEF08A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="38" y="62" width="42" height="6" fill="#15803D"/>'
      + '<rect x="110" y="38" width="34" height="66" fill="#16A34A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="106" y="30" width="42" height="12" fill="#15803D" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="116" y="50" width="22" height="8" fill="#0F172A"/>'
      + '<rect x="118" y="66" width="18" height="14" fill="#FFFFFF"/>'
      + '</svg>',

    facility_supermarket: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="160" height="120" rx="10" fill="#FEF3C7"/>'
      + '<rect x="14" y="26" width="132" height="78" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="14" y="18" width="22" height="22" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="36" y="18" width="22" height="22" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="58" y="18" width="22" height="22" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="80" y="18" width="22" height="22" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="102" y="18" width="22" height="22" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="124" y="18" width="22" height="22" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="26" y="52" width="46" height="40" fill="#E0F2FE" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="32" y="60" width="12" height="12" fill="#EF4444"/>'
      + '<rect x="48" y="60" width="12" height="12" fill="#22C55E"/>'
      + '<rect x="32" y="76" width="12" height="12" fill="#F59E0B"/>'
      + '<rect x="84" y="56" width="48" height="28" fill="#3B82F6" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="92" y="88" width="10" height="10" fill="#0F172A"/>'
      + '<rect x="116" y="88" width="10" height="10" fill="#0F172A"/>'
      + '</svg>',

    facility_library: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="160" height="120" rx="10" fill="#EFF6FF"/>'
      + '<rect x="16" y="26" width="128" height="78" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="16" y="16" width="128" height="18" fill="#1D4ED8" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="28" y="44" width="16" height="48" fill="#EF4444" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="48" y="44" width="16" height="48" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="68" y="44" width="16" height="48" fill="#22C55E" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="96" y="48" width="36" height="44" fill="#DBEAFE" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="102" y="56" width="24" height="6" fill="#1D4ED8"/>'
      + '<rect x="102" y="68" width="24" height="6" fill="#1D4ED8"/>'
      + '<rect x="102" y="80" width="16" height="6" fill="#1D4ED8"/>'
      + '</svg>',

    facility_clinic: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="160" height="120" rx="10" fill="#F0FDFA"/>'
      + '<rect x="20" y="20" width="120" height="84" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="20" y="20" width="120" height="16" fill="#0D9488" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="68" y="44" width="24" height="44" fill="#DC2626"/>'
      + '<rect x="58" y="54" width="44" height="24" fill="#DC2626"/>'
      + '<rect x="30" y="52" width="18" height="24" fill="#BAE6FD" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="112" y="52" width="18" height="24" fill="#BAE6FD" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>',

    facility_park: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="160" height="120" rx="10" fill="#E0F2FE"/>'
      + '<rect x="0" y="84" width="160" height="36" fill="#4ADE80"/>'
      + '<rect x="24" y="52" width="14" height="40" fill="#92400E" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="12" y="22" width="38" height="34" fill="#16A34A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="74" y="34" width="66" height="8" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="78" y="42" width="8" height="50" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="128" y="42" width="8" height="50" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="96" y="42" width="4" height="30" fill="#0F172A"/>'
      + '<rect x="114" y="42" width="4" height="30" fill="#0F172A"/>'
      + '<rect x="92" y="72" width="30" height="10" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="128" y="10" width="18" height="18" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>',

    item_octopus: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="18" y="22" width="124" height="76" rx="10" fill="#FEF08A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="30" y="34" width="34" height="34" fill="#F97316" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="52" y="48" width="34" height="34" fill="#22C55E" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="98" y="36" width="30" height="14" fill="#2563EB"/>'
      + '<rect x="98" y="58" width="30" height="10" fill="#0F172A"/>'
      + '</svg>',

    item_mtr_sign: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="16" y="20" width="128" height="80" rx="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="16" y="20" width="128" height="24" fill="#C8102E"/>'
      + '<rect x="30" y="58" width="100" height="12" fill="#2563EB"/>'
      + '<rect x="34" y="54" width="20" height="20" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="70" y="54" width="20" height="20" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="106" y="54" width="20" height="20" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>',

    item_envelope: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="18" y="24" width="124" height="72" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="22" y="28" width="116" height="18" fill="#E2E8F0"/>'
      + '<rect x="106" y="34" width="24" height="24" fill="#16A34A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="32" y="60" width="60" height="8" fill="#334155"/>'
      + '<rect x="32" y="74" width="44" height="8" fill="#64748B"/>'
      + '</svg>',

    item_parcel: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="30" y="22" width="100" height="76" fill="#D97706" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="72" y="22" width="16" height="76" fill="#FDE68A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="30" y="52" width="100" height="14" fill="#FDE68A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="96" y="30" width="24" height="18" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>',

    item_milk_apple: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="26" y="30" width="44" height="70" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="26" y="30" width="44" height="22" fill="#3B82F6" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="34" y="18" width="28" height="14" fill="#93C5FD" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="92" y="46" width="44" height="48" rx="8" fill="#EF4444" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="110" y="30" width="8" height="16" fill="#78350F"/>'
      + '<rect x="118" y="30" width="16" height="10" fill="#22C55E" stroke="#0F172A" stroke-width="2"/>'
      + '</svg>',

    item_basket: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="24" y="48" width="112" height="52" fill="#DC2626" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="44" y="24" width="72" height="10" fill="#0F172A"/>'
      + '<rect x="44" y="24" width="10" height="26" fill="#0F172A"/>'
      + '<rect x="106" y="24" width="10" height="26" fill="#0F172A"/>'
      + '<rect x="38" y="60" width="22" height="26" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="68" y="60" width="22" height="26" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="98" y="60" width="22" height="26" fill="#4ADE80" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>',

    item_storybook: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="20" y="22" width="60" height="76" fill="#FEF08A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="80" y="22" width="60" height="76" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="32" y="36" width="36" height="24" fill="#3B82F6" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="92" y="38" width="36" height="8" fill="#0F172A"/>'
      + '<rect x="92" y="54" width="36" height="8" fill="#64748B"/>'
      + '<rect x="92" y="70" width="24" height="8" fill="#64748B"/>'
      + '</svg>',

    item_library_card: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="18" y="24" width="124" height="72" rx="8" fill="#DBEAFE" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="18" y="24" width="124" height="20" fill="#1D4ED8"/>'
      + '<rect x="30" y="54" width="28" height="28" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="68" y="56" width="6" height="26" fill="#0F172A"/>'
      + '<rect x="78" y="56" width="10" height="26" fill="#0F172A"/>'
      + '<rect x="92" y="56" width="6" height="26" fill="#0F172A"/>'
      + '<rect x="102" y="56" width="12" height="26" fill="#0F172A"/>'
      + '<rect x="118" y="56" width="6" height="26" fill="#0F172A"/>'
      + '</svg>',

    item_thermometer: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="20" y="44" width="120" height="32" rx="10" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="30" y="54" width="62" height="12" fill="#EF4444"/>'
      + '<rect x="98" y="50" width="32" height="20" fill="#BAE6FD" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="104" y="56" width="20" height="8" fill="#0F172A"/>'
      + '</svg>',

    item_bandaid: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="22" y="34" width="116" height="52" rx="14" fill="#FDE68A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="58" y="34" width="44" height="52" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="76" y="46" width="8" height="28" fill="#DC2626"/>'
      + '<rect x="66" y="56" width="28" height="8" fill="#DC2626"/>'
      + '<rect x="36" y="48" width="8" height="8" fill="#B45309"/>'
      + '<rect x="36" y="64" width="8" height="8" fill="#B45309"/>'
      + '<rect x="116" y="48" width="8" height="8" fill="#B45309"/>'
      + '<rect x="116" y="64" width="8" height="8" fill="#B45309"/>'
      + '</svg>',

    item_ball: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="44" y="20" width="72" height="72" rx="16" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="68" y="44" width="24" height="24" fill="#0F172A"/>'
      + '<rect x="48" y="24" width="18" height="18" fill="#0F172A"/>'
      + '<rect x="94" y="24" width="18" height="18" fill="#0F172A"/>'
      + '<rect x="48" y="70" width="18" height="18" fill="#0F172A"/>'
      + '<rect x="94" y="70" width="18" height="18" fill="#0F172A"/>'
      + '</svg>',

    item_bottle_hat: '<svg viewBox="0 0 160 120" role="img" aria-hidden="true">'
      + '<rect x="30" y="34" width="34" height="66" rx="6" fill="#38BDF8" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="38" y="20" width="18" height="14" fill="#1D4ED8" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="82" y="48" width="56" height="32" fill="#FACC15" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="74" y="76" width="72" height="16" fill="#F59E0B" stroke="#0F172A" stroke-width="4"/>'
      + '</svg>',

    action_mtr_closed: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="210" fill="#E2E8F0"/>'
      + '<rect x="0" y="0" width="480" height="38" fill="#C8102E"/>'
      + '<rect x="190" y="8" width="100" height="22" rx="4" fill="#FFFFFF"/>'
      + '<text x="240" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#C8102E">港鐵站入閘機</text>'
      + '<rect x="70" y="54" width="340" height="58" rx="6" fill="#F8FAFC" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="84" y="64" width="72" height="28" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="172" y="64" width="72" height="28" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="260" y="64" width="72" height="28" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="348" y="64" width="48" height="28" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="70" y="100" width="340" height="12" fill="#C8102E"/>'
      + '<polygon points="0,126 480,126 480,210 0,210" fill="#CBD5E1"/>'
      + '<rect x="96" y="86" width="64" height="124" fill="#64748B" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="320" y="86" width="64" height="124" fill="#64748B" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="330" y="96" width="44" height="32" rx="6" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<text x="352" y="117" text-anchor="middle" font-size="13" font-weight="900" fill="#0F172A">拍卡</text>'
      + '<rect x="160" y="118" width="160" height="34" fill="#EF4444" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="352" y="150" width="84" height="52" rx="8" fill="#FEF08A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="364" y="162" width="24" height="24" fill="#F97316" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="380" y="170" width="24" height="24" fill="#22C55E" stroke="#0F172A" stroke-width="2"/>'
      + '</svg>',

    action_mtr_open: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="210" fill="#DCFCE7"/>'
      + '<rect x="0" y="0" width="480" height="38" fill="#15803D"/>'
      + '<rect x="176" y="8" width="128" height="22" rx="4" fill="#FFFFFF"/>'
      + '<text x="240" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#15803D">嘟！閘門已打開</text>'
      + '<rect x="70" y="54" width="340" height="58" rx="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="84" y="64" width="72" height="28" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="172" y="64" width="72" height="28" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="260" y="64" width="72" height="28" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="348" y="64" width="48" height="28" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="70" y="100" width="340" height="12" fill="#C8102E"/>'
      + '<polygon points="0,126 480,126 480,210 0,210" fill="#BBF7D0"/>'
      + '<rect x="96" y="86" width="64" height="124" fill="#64748B" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="320" y="86" width="64" height="124" fill="#64748B" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="330" y="96" width="44" height="32" rx="6" fill="#22C55E" stroke="#0F172A" stroke-width="3"/>'
      + '<text x="352" y="117" text-anchor="middle" font-size="15" font-weight="900" fill="#FFFFFF">✔</text>'
      + '<polygon points="240,126 274,162 256,162 256,196 224,196 224,162 206,162" fill="#16A34A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="32" y="56" width="24" height="24" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="424" y="56" width="24" height="24" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>',

    action_post_ready: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="210" fill="#ECFDF5"/>'
      + '<rect x="0" y="148" width="480" height="62" fill="#CBD5E1"/>'
      + '<rect x="24" y="20" width="180" height="128" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="24" y="20" width="180" height="28" fill="#15803D"/>'
      + '<text x="114" y="39" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">香港郵政</text>'
      + '<rect x="228" y="32" width="114" height="162" rx="10" fill="#16A34A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="218" y="20" width="134" height="22" rx="6" fill="#15803D" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="246" y="64" width="78" height="18" rx="4" fill="#0F172A"/>'
      + '<rect x="254" y="102" width="62" height="44" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>'
      + '<text x="285" y="129" text-anchor="middle" font-size="14" font-weight="900" fill="#15803D">投信口</text>'
      + '<rect x="92" y="96" width="112" height="72" rx="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="172" y="106" width="22" height="22" fill="#EF4444" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="108" y="130" width="54" height="8" fill="#334155"/>'
      + '<rect x="108" y="144" width="40" height="8" fill="#64748B"/>'
      + '</svg>',

    action_post_done: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="210" fill="#DCFCE7"/>'
      + '<rect x="0" y="148" width="480" height="62" fill="#BBF7D0"/>'
      + '<rect x="180" y="30" width="120" height="164" rx="10" fill="#16A34A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="170" y="18" width="140" height="22" rx="6" fill="#15803D" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="200" y="62" width="80" height="18" rx="4" fill="#0F172A"/>'
      + '<rect x="204" y="100" width="72" height="52" rx="8" fill="#FEF08A" stroke="#0F172A" stroke-width="3"/>'
      + '<text x="240" y="132" text-anchor="middle" font-size="16" font-weight="900" fill="#15803D">已寄出✔</text>'
      + '<rect x="64" y="54" width="28" height="28" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="388" y="54" width="28" height="28" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>',

    action_market_ready: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="210" fill="#FEF3C7"/>'
      + '<rect x="44" y="18" width="392" height="92" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="44" y="18" width="392" height="24" fill="#DC2626"/>'
      + '<text x="240" y="35" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">超級市場新鮮貨架</text>'
      + '<rect x="130" y="54" width="42" height="46" rx="8" fill="#EF4444" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="190" y="52" width="42" height="48" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="190" y="52" width="42" height="16" fill="#3B82F6"/>'
      + '<rect x="256" y="58" width="42" height="42" rx="6" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="316" y="58" width="42" height="42" rx="6" fill="#22C55E" stroke="#0F172A" stroke-width="3"/>'
      + '<polygon points="108,132 372,132 396,204 84,204" fill="#DBEAFE" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="92" y="122" width="296" height="16" rx="6" fill="#1D4ED8" stroke="#0F172A" stroke-width="4"/>'
      + '<text x="240" y="176" text-anchor="middle" font-size="15" font-weight="900" fill="#1E3A8A">我嘅購物車（未放入食物）</text>'
      + '</svg>',

    action_market_done: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="210" fill="#DCFCE7"/>'
      + '<rect x="44" y="18" width="392" height="72" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="44" y="18" width="392" height="24" fill="#15803D"/>'
      + '<text x="240" y="35" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">買齊晒！嘟機付款成功</text>'
      + '<polygon points="108,118 372,118 396,200 84,200" fill="#3B82F6" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="148" y="88" width="48" height="48" rx="10" fill="#EF4444" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="216" y="78" width="48" height="58" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="216" y="78" width="48" height="18" fill="#38BDF8"/>'
      + '<rect x="284" y="90" width="48" height="46" rx="8" fill="#FACC15" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="92" y="114" width="296" height="14" rx="6" fill="#1E3A8A" stroke="#0F172A" stroke-width="4"/>'
      + '<text x="240" y="174" text-anchor="middle" font-size="16" font-weight="900" fill="#FFFFFF">購物車滿滿 ✔</text>'
      + '<rect x="26" y="54" width="24" height="24" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="430" y="54" width="24" height="24" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>',

    action_library_ready: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="210" fill="#EFF6FF"/>'
      + '<rect x="30" y="18" width="420" height="72" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="48" y="28" width="22" height="52" fill="#EF4444" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="76" y="28" width="22" height="52" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="104" y="28" width="22" height="52" fill="#22C55E" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="132" y="28" width="22" height="52" fill="#3B82F6" stroke="#0F172A" stroke-width="3"/>'
      + '<text x="306" y="60" text-anchor="middle" font-size="15" font-weight="900" fill="#1D4ED8">香港公共圖書館自助借書機</text>'
      + '<rect x="0" y="106" width="480" height="104" fill="#CBD5E1" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="264" y="120" width="154" height="74" rx="10" fill="#1E293B" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="282" y="136" width="118" height="16" fill="#EF4444"/>'
      + '<text x="341" y="178" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">條碼掃描區</text>'
      + '<rect x="66" y="118" width="154" height="78" rx="6" fill="#FEF08A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="82" y="132" width="122" height="14" fill="#1D4ED8"/>'
      + '<text x="143" y="176" text-anchor="middle" font-size="15" font-weight="900" fill="#0F172A">我嘅故事書</text>'
      + '</svg>',

    action_library_done: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="210" fill="#DCFCE7"/>'
      + '<rect x="0" y="106" width="480" height="104" fill="#BBF7D0" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="136" y="34" width="208" height="144" rx="12" fill="#FEF08A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="160" y="54" width="160" height="16" fill="#1D4ED8"/>'
      + '<rect x="176" y="88" width="128" height="62" rx="10" fill="#16A34A" stroke="#0F172A" stroke-width="4"/>'
      + '<text x="240" y="126" text-anchor="middle" font-size="18" font-weight="900" fill="#FFFFFF">借書成功 ✔</text>'
      + '<rect x="44" y="48" width="26" height="26" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="410" y="48" width="26" height="26" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>',

    action_clinic_ready: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="210" fill="#F0FDFA"/>'
      + '<rect x="0" y="0" width="480" height="36" fill="#0D9488"/>'
      + '<text x="240" y="24" text-anchor="middle" font-size="15" font-weight="900" fill="#FFFFFF">社區診所護理室</text>'
      + '<rect x="38" y="56" width="16" height="40" fill="#DC2626"/>'
      + '<rect x="26" y="68" width="40" height="16" fill="#DC2626"/>'
      + '<rect x="136" y="52" width="116" height="136" rx="18" fill="#FDBA74" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="166" y="82" width="12" height="12" fill="#0F172A"/>'
      + '<rect x="210" y="82" width="12" height="12" fill="#0F172A"/>'
      + '<rect x="178" y="132" width="32" height="22" rx="6" fill="#EF4444" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="292" y="102" width="144" height="58" rx="16" fill="#FDE68A" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="340" y="102" width="48" height="58" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>'
      + '<text x="364" y="137" text-anchor="middle" font-size="15" font-weight="900" fill="#DC2626">膠布</text>'
      + '</svg>',

    action_clinic_done: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="210" fill="#DCFCE7"/>'
      + '<rect x="0" y="0" width="480" height="36" fill="#15803D"/>'
      + '<text x="240" y="24" text-anchor="middle" font-size="15" font-weight="900" fill="#FFFFFF">貼好膠布！好返晒笑咪咪 ✔</text>'
      + '<rect x="176" y="48" width="128" height="146" rx="20" fill="#FDBA74" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="208" y="78" width="12" height="12" fill="#0F172A"/>'
      + '<rect x="260" y="78" width="12" height="12" fill="#0F172A"/>'
      + '<rect x="214" y="104" width="52" height="12" rx="6" fill="#15803D"/>'
      + '<rect x="196" y="136" width="88" height="30" rx="10" fill="#FDE68A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="226" y="136" width="28" height="30" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>'
      + '<rect x="52" y="64" width="26" height="26" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="402" y="64" width="26" height="26" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>',

    action_park_ready: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="132" fill="#BAE6FD"/>'
      + '<rect x="0" y="132" width="480" height="78" fill="#4ADE80"/>'
      + '<rect x="394" y="16" width="32" height="32" rx="6" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="64" y="92" width="22" height="56" fill="#92400E" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="38" y="42" width="74" height="56" rx="10" fill="#16A34A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="392" y="92" width="22" height="56" fill="#92400E" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="366" y="42" width="74" height="56" rx="10" fill="#16A34A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="148" y="0" width="12" height="176" fill="#334155" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="320" y="0" width="12" height="176" fill="#334155" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="136" y="166" width="208" height="26" rx="6" fill="#FACC15" stroke="#0F172A" stroke-width="4"/>'
      + '<text x="240" y="185" text-anchor="middle" font-size="15" font-weight="900" fill="#0F172A">我坐喺鞦韆上面準備起飛！</text>'
      + '</svg>',

    action_park_done: '<svg viewBox="0 0 480 210" role="img" aria-hidden="true">'
      + '<rect x="0" y="0" width="480" height="162" fill="#7DD3FC"/>'
      + '<rect x="0" y="162" width="480" height="48" fill="#4ADE80"/>'
      + '<rect x="382" y="18" width="38" height="38" rx="8" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="58" y="28" width="76" height="20" rx="8" fill="#FFFFFF"/>'
      + '<rect x="210" y="18" width="90" height="22" rx="8" fill="#FFFFFF"/>'
      + '<polygon points="116,0 132,0 164,140 148,140" fill="#334155" stroke="#0F172A" stroke-width="3"/>'
      + '<polygon points="348,0 364,0 332,140 316,140" fill="#334155" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="132" y="128" width="216" height="28" rx="8" fill="#FACC15" stroke="#0F172A" stroke-width="4"/>'
      + '<text x="240" y="148" text-anchor="middle" font-size="16" font-weight="900" fill="#0F172A">哇！盪得好高好開心 ✔</text>'
      + '<rect x="28" y="76" width="26" height="26" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="426" y="76" width="26" height="26" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '</svg>'
  };

  /* ========================================================================
     2. 題庫、香港社區設施與第一身 RPG 對話資料（只存於此頁記憶體）
     ======================================================================== */
  var FACILITIES = [
    {
      id: "mtr",
      name: "港鐵站",
      locationName: "港鐵站大堂",
      npcName: "港鐵站職員",
      brandColor: "#C8102E",
      svgKey: "facility_mtr",
      wrongRemark: "我行去港鐵站門口望一望……呢度係拍八達通搭列車嘅地方喎！",
      miniAction: {
        instruction: "「歡迎嚟到港鐵站！小特工，請你按一下大按鈕，親手拍八達通入閘啦！」",
        buttonLabel: "▶ 拍八達通入閘",
        doneText: "嘟！閘門打開喇，我順利入閘搭港鐵！",
        beforeSvgKey: "action_mtr_closed",
        afterSvgKey: "action_mtr_open"
      }
    },
    {
      id: "post_office",
      name: "郵局",
      locationName: "香港郵局門口",
      npcName: "郵局叔叔",
      brandColor: "#15803D",
      svgKey: "facility_post_office",
      wrongRemark: "我行到郵局門口睇一睇……呢度係買郵票同寄信嘅地方喎！",
      miniAction: {
        instruction: "「早晨小特工！你搵啱郵局喇，請按一下大按鈕，親手把信放入綠色香港郵筒！」",
        buttonLabel: "▶ 把信放入郵筒",
        doneText: "叻仔叻女！我已經親手把信安全寄出！",
        beforeSvgKey: "action_post_ready",
        afterSvgKey: "action_post_done"
      }
    },
    {
      id: "supermarket",
      name: "超級市場",
      locationName: "超級市場貨架前",
      npcName: "超市姐姐",
      brandColor: "#D97706",
      svgKey: "facility_supermarket",
      wrongRemark: "我行入超級市場望一望……呢度係買新鮮食物同日用品嘅地方喎！",
      miniAction: {
        instruction: "「歡迎光臨！小特工，請按一下大按鈕，把蘋果同牛奶放入你嘅購物車啦！」",
        buttonLabel: "▶ 放入購物車",
        doneText: "嘟！蘋果同牛奶我全部買齊晒！",
        beforeSvgKey: "action_market_ready",
        afterSvgKey: "action_market_done"
      }
    },
    {
      id: "library",
      name: "圖書館",
      locationName: "香港公共圖書館",
      npcName: "圖書館管理員",
      brandColor: "#1D4ED8",
      svgKey: "facility_library",
      wrongRemark: "我行去圖書館門口望一望……呢度要保持安靜睇書同借書喎！",
      miniAction: {
        instruction: "「噓～歡迎嚟到圖書館！請按一下大按鈕，幫自己掃描故事書條碼借書！」",
        buttonLabel: "▶ 掃描借故事書",
        doneText: "借書成功！我會喺圖書館保持安靜！",
        beforeSvgKey: "action_library_ready",
        afterSvgKey: "action_library_done"
      }
    },
    {
      id: "clinic",
      name: "診所",
      locationName: "社區診所護理室",
      npcName: "診所護士姐姐",
      brandColor: "#0D9488",
      svgKey: "facility_clinic",
      wrongRemark: "我行到診所門口望一望……呢度有紅十字標誌，係唔舒服睇醫生嘅地方喎！",
      miniAction: {
        instruction: "「小特工你到喇！唔使驚，按一下大按鈕，一齊幫小熊公仔貼好膠布啦！」",
        buttonLabel: "▶ 幫公仔貼膠布",
        doneText: "貼好膠布喇！小熊公仔好返晒笑咪咪！",
        beforeSvgKey: "action_clinic_ready",
        afterSvgKey: "action_clinic_done"
      }
    },
    {
      id: "park",
      name: "公園",
      locationName: "香港社區公園",
      npcName: "公園管理員",
      brandColor: "#16A34A",
      svgKey: "facility_park",
      wrongRemark: "我行去公園草地望一望……呢度有大樹同鞦韆，係做運動同玩嘅地方喎！",
      miniAction: {
        instruction: "「今日天氣咁好！小特工，坐上鞦韆按一下大按鈕，一齊開心盪鞦韆啦！」",
        buttonLabel: "▶ 推一下盪鞦韆",
        doneText: "哇！我盪得好高好開心呀！",
        beforeSvgKey: "action_park_ready",
        afterSvgKey: "action_park_done"
      }
    }
  ];

  var FACILITY_MAP = {};
  FACILITIES.forEach(function (item) {
    FACILITY_MAP[item.id] = item;
  });

  var QUESTIONS = [
    {
      id: "q01",
      facilityId: "mtr",
      itemName: "八達通",
      prompt: "「我拎住八達通，想搭港鐵返學！前面有幾條路，我應該行去邊度？」",
      itemSvgKey: "item_octopus",
      hintText: "社區嚮導阿明：「邊度有閘機可以拍八達通搭車呀？再睇睇前面嘅路牌！」",
      distractorOrder: ["park", "post_office", "clinic"]
    },
    {
      id: "q02",
      facilityId: "mtr",
      itemName: "港鐵路線圖",
      prompt: "「我聽到廣播講『請勿靠近車門』，我想搭列車過海，要行去邊度？」",
      itemSvgKey: "item_mtr_sign",
      hintText: "社區嚮導阿明：「再睇清楚啲，前面邊度可以搭列車過海呢？」",
      distractorOrder: ["library", "supermarket", "park"]
    },
    {
      id: "q03",
      facilityId: "post_office",
      itemName: "生日信封",
      prompt: "「我寫好一張生日卡想寄畀好朋友！我應該行去前面邊個地方？」",
      itemSvgKey: "item_envelope",
      hintText: "社區嚮導阿明：「邊度有綠色香港郵筒可以寄信呀？」",
      distractorOrder: ["supermarket", "mtr", "park"]
    },
    {
      id: "q04",
      facilityId: "post_office",
      itemName: "郵寄包裹",
      prompt: "「我抱住個包裹，要買郵票同寄畀屋企人！我應該行去邊度？」",
      itemSvgKey: "item_parcel",
      hintText: "社區嚮導阿明：「再搵一搵，邊度可以買郵票同寄包裹呀？」",
      distractorOrder: ["clinic", "library", "mtr"]
    },
    {
      id: "q05",
      facilityId: "supermarket",
      itemName: "蘋果同牛奶清單",
      prompt: "「我屋企冇晒蘋果同牛奶，我想幫屋企買食物，應該行去邊度？」",
      itemSvgKey: "item_milk_apple",
      hintText: "社區嚮導阿明：「邊度有大貨架可以買蘋果同牛奶呢？」",
      distractorOrder: ["library", "clinic", "post_office"]
    },
    {
      id: "q06",
      facilityId: "supermarket",
      itemName: "購物籃",
      prompt: "「我拎住購物籃，想買新鮮麵包同雞蛋！我應該行去邊度？」",
      itemSvgKey: "item_basket",
      hintText: "社區嚮導阿明：「再睇睇，邊度可以推購物車買麵包同食物呀？」",
      distractorOrder: ["park", "mtr", "clinic"]
    },
    {
      id: "q07",
      facilityId: "library",
      itemName: "故事書",
      prompt: "「我想免費借多幾本故事書返屋企睇！我應該行去前面邊度？」",
      itemSvgKey: "item_storybook",
      hintText: "社區嚮導阿明：「邊度有好多書架可以免費借故事書呀？」",
      distractorOrder: ["supermarket", "park", "post_office"]
    },
    {
      id: "q08",
      facilityId: "library",
      itemName: "圖書證",
      prompt: "「我拎住圖書證，想搵個安靜嘅地方坐低睇書，應該行去邊度？」",
      itemSvgKey: "item_library_card",
      hintText: "社區嚮導阿明：「再試一下，邊度要保持安靜同可以用圖書證借書呢？」",
      distractorOrder: ["mtr", "clinic", "supermarket"]
    },
    {
      id: "q09",
      facilityId: "clinic",
      itemName: "探熱針",
      prompt: "「我覺得有啲發燒唔舒服，要探熱同睇醫生！我應該行去邊度？」",
      itemSvgKey: "item_thermometer",
      hintText: "社區嚮導阿明：「唔舒服睇醫生，要搵有紅十字標誌嘅地方呀！」",
      distractorOrder: ["park", "library", "supermarket"]
    },
    {
      id: "q10",
      facilityId: "clinic",
      itemName: "止血膠布",
      prompt: "「我唔小心跌親擦傷手腳，要搵醫護幫手消毒同貼膠布，應該行去邊度？」",
      itemSvgKey: "item_bandaid",
      hintText: "社區嚮導阿明：「再睇清楚啲，邊度有醫生同護士姐姐幫手包紮傷口呀？」",
      distractorOrder: ["post_office", "mtr", "park"]
    },
    {
      id: "q11",
      facilityId: "park",
      itemName: "足球",
      prompt: "「我帶住足球，想同朋友一齊玩滑梯同盪鞦韆！我應該行去邊度？」",
      itemSvgKey: "item_ball",
      hintText: "社區嚮導阿明：「邊度有大樹、草地同鞦韆可以一齊玩呀？」",
      distractorOrder: ["clinic", "post_office", "library"]
    },
    {
      id: "q12",
      facilityId: "park",
      itemName: "水樽同太陽帽",
      prompt: "「今日放假，我戴上太陽帽帶水樽想去草地散步睇雀仔，應該行去邊度？」",
      itemSvgKey: "item_bottle_hat",
      hintText: "社區嚮導阿明：「再搵一搵，邊度有綠油油嘅草地同大樹可以散步呀？」",
      distractorOrder: ["mtr", "supermarket", "clinic"]
    }
  ];

  /* ========================================================================
     3. 第一身街頭透視視窗生成＋RPG 稱號計算＋純邏輯函式
     ======================================================================== */
  function getAgentRank(totalStars, totalQuestions) {
    var maxStars = Math.max(1, (Number(totalQuestions) || 10) * 2);
    var ratio = Math.min(1, Math.max(0, (Number(totalStars) || 0) / maxStars));
    if (ratio >= 0.85) {
      return { level: 4, title: "香港社區大師", label: "Lv.4 香港社區大師", percent: Math.round(ratio * 100) };
    }
    if (ratio >= 0.55) {
      return { level: 3, title: "街坊好幫手", label: "Lv.3 街坊好幫手", percent: Math.round(ratio * 100) };
    }
    if (ratio >= 0.25) {
      return { level: 2, title: "社區探索員", label: "Lv.2 社區探索員", percent: Math.round(ratio * 100) };
    }
    return { level: 1, title: "見習小特工", label: "Lv.1 見習小特工", percent: Math.round(ratio * 100) };
  }

  function getDirectionLabel(index, total) {
    if (total <= 1) {
      return "正前方街口";
    }
    if (total === 2) {
      return index === 0 ? "左面街口" : "右面街口";
    }
    if (total === 3) {
      if (index === 0) {
        return "左面街口";
      }
      if (index === 1) {
        return "正前方大道";
      }
      return "右面街口";
    }
    var labels4 = ["最左面街口", "左前方街口", "右前方街口", "最右面街口"];
    return labels4[index] || ("街口 " + (index + 1));
  }

  function renderCenterFacadeSvg(facility) {
    if (!facility) {
      return "";
    }
    var id = facility.id;
    if (id === "mtr") {
      return '<rect x="176" y="42" width="288" height="148" rx="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
        + '<rect x="168" y="34" width="304" height="36" rx="6" fill="#C8102E" stroke="#0F172A" stroke-width="4"/>'
        + '<rect x="266" y="41" width="108" height="22" rx="4" fill="#FFFFFF"/>'
        + '<text x="320" y="57" text-anchor="middle" font-size="14" font-weight="900" fill="#C8102E">港鐵站 MTR</text>'
        + '<rect x="196" y="84" width="94" height="106" fill="#E2E8F0" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="206" y="96" width="74" height="44" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>'
        + '<rect x="306" y="88" width="138" height="102" fill="#F1F5F9" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="318" y="128" width="24" height="62" fill="#64748B" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="408" y="128" width="24" height="62" fill="#64748B" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="342" y="148" width="66" height="18" fill="#EF4444" stroke="#0F172A" stroke-width="2"/>'
        + '<rect x="324" y="134" width="12" height="12" fill="#FACC15" stroke="#0F172A" stroke-width="2"/>';
    }
    if (id === "post_office") {
      return '<rect x="172" y="44" width="224" height="146" rx="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
        + '<rect x="166" y="36" width="236" height="34" rx="6" fill="#15803D" stroke="#0F172A" stroke-width="4"/>'
        + '<text x="284" y="58" text-anchor="middle" font-size="15" font-weight="900" fill="#FFFFFF">香港郵政・郵局</text>'
        + '<rect x="194" y="86" width="114" height="64" rx="6" fill="#FEF08A" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="210" y="102" width="82" height="10" fill="#15803D"/>'
        + '<rect x="210" y="120" width="58" height="10" fill="#334155"/>'
        + '<rect x="324" y="92" width="54" height="98" fill="#DCFCE7" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="408" y="72" width="60" height="120" rx="8" fill="#16A34A" stroke="#0F172A" stroke-width="4"/>'
        + '<rect x="400" y="60" width="76" height="18" rx="6" fill="#15803D" stroke="#0F172A" stroke-width="4"/>'
        + '<rect x="420" y="92" width="36" height="12" rx="3" fill="#0F172A"/>'
        + '<rect x="422" y="118" width="32" height="24" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>';
    }
    if (id === "supermarket") {
      return '<rect x="174" y="48" width="292" height="142" rx="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
        + '<rect x="166" y="32" width="44" height="34" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="210" y="32" width="44" height="34" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="254" y="32" width="44" height="34" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="298" y="32" width="44" height="34" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="342" y="32" width="44" height="34" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="386" y="32" width="44" height="34" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="430" y="32" width="44" height="34" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="242" y="72" width="156" height="26" rx="6" fill="#0F172A"/>'
        + '<text x="320" y="90" text-anchor="middle" font-size="14" font-weight="900" fill="#FACC15">香港超級市場</text>'
        + '<rect x="192" y="106" width="124" height="70" fill="#E0F2FE" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="206" y="120" width="22" height="22" rx="5" fill="#EF4444" stroke="#0F172A" stroke-width="2"/>'
        + '<rect x="236" y="116" width="22" height="26" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>'
        + '<rect x="236" y="116" width="22" height="8" fill="#3B82F6"/>'
        + '<rect x="266" y="120" width="22" height="22" rx="4" fill="#22C55E" stroke="#0F172A" stroke-width="2"/>'
        + '<rect x="206" y="148" width="82" height="16" rx="4" fill="#F59E0B" stroke="#0F172A" stroke-width="2"/>'
        + '<rect x="334" y="108" width="114" height="82" fill="#DBEAFE" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="354" y="138" width="74" height="32" rx="4" fill="#3B82F6" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="364" y="174" width="12" height="12" fill="#0F172A"/>'
        + '<rect x="406" y="174" width="12" height="12" fill="#0F172A"/>';
    }
    if (id === "library") {
      return '<rect x="176" y="44" width="288" height="146" rx="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
        + '<rect x="168" y="34" width="304" height="36" rx="6" fill="#1D4ED8" stroke="#0F172A" stroke-width="4"/>'
        + '<text x="320" y="57" text-anchor="middle" font-size="15" font-weight="900" fill="#FFFFFF">香港公共圖書館</text>'
        + '<rect x="194" y="84" width="144" height="92" fill="#EFF6FF" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="208" y="96" width="22" height="68" fill="#EF4444" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="236" y="96" width="22" height="68" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="264" y="96" width="22" height="68" fill="#22C55E" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="292" y="96" width="22" height="68" fill="#3B82F6" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="354" y="88" width="90" height="102" fill="#DBEAFE" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="368" y="108" width="62" height="10" fill="#1D4ED8"/>'
        + '<rect x="368" y="128" width="62" height="10" fill="#1D4ED8"/>'
        + '<rect x="368" y="148" width="44" height="10" fill="#1D4ED8"/>';
    }
    if (id === "clinic") {
      return '<rect x="180" y="42" width="280" height="148" rx="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>'
        + '<rect x="172" y="34" width="296" height="34" rx="6" fill="#0D9488" stroke="#0F172A" stroke-width="4"/>'
        + '<text x="320" y="56" text-anchor="middle" font-size="15" font-weight="900" fill="#FFFFFF">香港社區診所</text>'
        + '<rect x="304" y="82" width="32" height="68" fill="#DC2626"/>'
        + '<rect x="286" y="100" width="68" height="32" fill="#DC2626"/>'
        + '<rect x="198" y="92" width="66" height="72" rx="6" fill="#BAE6FD" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="376" y="92" width="66" height="98" rx="4" fill="#CCFBF1" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="390" y="110" width="38" height="44" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>';
    }
    return '<rect x="170" y="42" width="300" height="148" rx="10" fill="#E0F2FE" stroke="#0F172A" stroke-width="4"/>'
      + '<rect x="172" y="138" width="296" height="50" fill="#4ADE80"/>'
      + '<rect x="166" y="32" width="308" height="30" rx="6" fill="#16A34A" stroke="#0F172A" stroke-width="4"/>'
      + '<text x="320" y="52" text-anchor="middle" font-size="15" font-weight="900" fill="#FFFFFF">香港社區公園</text>'
      + '<rect x="206" y="112" width="20" height="48" fill="#92400E" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="184" y="72" width="64" height="46" rx="10" fill="#16A34A" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="284" y="78" width="146" height="12" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="292" y="90" width="12" height="78" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="410" y="90" width="12" height="78" fill="#DC2626" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="334" y="90" width="5" height="50" fill="#0F172A"/>'
      + '<rect x="374" y="90" width="5" height="50" fill="#0F172A"/>'
      + '<rect x="326" y="138" width="62" height="14" rx="4" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>';
  }

  function buildStreetPovSvg(options, wrongChoices, facingIndex) {
    var list = options || [];
    var tried = wrongChoices || [];
    var total = list.length;
    var safeIndex = total > 0 ? ((Number(facingIndex) || 0) % total + total) % total : 0;
    var centerFac = list[safeIndex] || FACILITIES[0];
    var leftFac = total > 1 ? list[(safeIndex - 1 + total) % total] : null;
    var rightFac = total > 1 ? list[(safeIndex + 1) % total] : null;
    var isCenterTried = centerFac && tried.indexOf(centerFac.id) >= 0;

    var parallax = (safeIndex - Math.floor(total / 2)) * 28;
    var sunX = Math.max(420, Math.min(585, 520 - parallax));

    var svg = '<svg viewBox="0 0 640 245" role="img" aria-hidden="true">';

    svg += '<rect x="0" y="0" width="640" height="162" fill="#BAE6FD"/>'
      + '<rect x="0" y="96" width="640" height="66" fill="#E0F2FE"/>'
      + '<rect x="' + sunX + '" y="12" width="34" height="34" rx="8" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>'
      + '<rect x="' + (60 - parallax * 0.6) + '" y="16" width="76" height="16" rx="8" fill="#FFFFFF"/>'
      + '<rect x="' + (280 - parallax * 0.6) + '" y="10" width="90" height="18" rx="8" fill="#FFFFFF"/>';

    svg += '<rect x="0" y="160" width="640" height="85" fill="#CBD5E1"/>'
      + '<polygon points="154,190 486,190 596,245 44,245" fill="#475569"/>'
      + '<polygon points="282,190 358,190 374,245 266,245" fill="#64748B"/>'
      + '<polygon points="294,196 346,196 350,208 290,208" fill="#FACC15"/>'
      + '<polygon points="284,220 356,220 362,234 278,234" fill="#FFFFFF"/>';

    if (leftFac) {
      var leftTried = tried.indexOf(leftFac.id) >= 0;
      svg += '<polygon points="0,48 118,68 118,186 0,196" fill="#F8FAFC" stroke="#0F172A" stroke-width="3"' + (leftTried ? ' opacity="0.55"' : '') + '/>'
        + '<polygon points="0,44 118,64 118,92 0,76" fill="' + (leftTried ? "#94A3B8" : leftFac.brandColor) + '" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="8" y="106" width="98" height="36" rx="8" fill="#0F172A" opacity="0.88"/>'
        + '<text x="57" y="129" text-anchor="middle" font-size="13" font-weight="900" fill="#FEF08A">◀ ' + leftFac.name + '</text>';
    }

    if (rightFac) {
      var rightTried = tried.indexOf(rightFac.id) >= 0;
      svg += '<polygon points="640,48 522,68 522,186 640,196" fill="#F8FAFC" stroke="#0F172A" stroke-width="3"' + (rightTried ? ' opacity="0.55"' : '') + '/>'
        + '<polygon points="640,44 522,64 522,92 640,76" fill="' + (rightTried ? "#94A3B8" : rightFac.brandColor) + '" stroke="#0F172A" stroke-width="3"/>'
        + '<rect x="534" y="106" width="98" height="36" rx="8" fill="#0F172A" opacity="0.88"/>'
        + '<text x="583" y="129" text-anchor="middle" font-size="13" font-weight="900" fill="#FEF08A">' + rightFac.name + ' ▶</text>';
    }

    svg += '<g' + (isCenterTried ? ' opacity="0.62"' : '') + '>'
      + renderCenterFacadeSvg(centerFac)
      + '</g>';

    if (isCenterTried) {
      svg += '<rect x="184" y="100" width="272" height="52" rx="12" fill="#FFEDD5" stroke="#9A3412" stroke-width="4" stroke-dasharray="10 6"/>'
        + '<text x="320" y="132" text-anchor="middle" font-size="17" font-weight="900" fill="#7C2D12">✕ 啱啱去過，左右轉再搵搵</text>';
    }

    svg += '</svg>';
    return svg;
  }

  function shuffleArray(list, rng) {
    var randomFn = typeof rng === "function" ? rng : Math.random;
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i -= 1) {
      var j = Math.floor(randomFn() * (i + 1));
      var temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
    return arr;
  }

  function generateQuestionQueue(totalQuestions, rng) {
    var count = Math.min(Math.max(1, Number(totalQuestions) || 10), QUESTIONS.length);
    var grouped = {};
    QUESTIONS.forEach(function (q) {
      if (!grouped[q.facilityId]) {
        grouped[q.facilityId] = [];
      }
      grouped[q.facilityId].push(q);
    });

    var chosen = [];
    var remaining = [];
    var facilityIds = shuffleArray(Object.keys(grouped), rng);

    facilityIds.forEach(function (fid) {
      var pool = shuffleArray(grouped[fid], rng);
      if (chosen.length < count) {
        chosen.push(pool[0]);
        for (var k = 1; k < pool.length; k += 1) {
          remaining.push(pool[k]);
        }
      } else {
        remaining = remaining.concat(pool);
      }
    });

    if (chosen.length < count) {
      var shuffledRemaining = shuffleArray(remaining, rng);
      chosen = chosen.concat(shuffledRemaining.slice(0, count - chosen.length));
    }

    var queue = shuffleArray(chosen, rng);

    for (var idx = 1; idx < queue.length; idx += 1) {
      if (queue[idx].facilityId === queue[idx - 1].facilityId) {
        for (var swapIdx = idx + 1; swapIdx < queue.length; swapIdx += 1) {
          if (queue[swapIdx].facilityId !== queue[idx - 1].facilityId) {
            var holder = queue[idx];
            queue[idx] = queue[swapIdx];
            queue[swapIdx] = holder;
            break;
          }
        }
      }
    }

    return queue;
  }

  function generateOptions(question, difficulty, rng) {
    var optionCount = Math.min(Math.max(2, Number(difficulty) || 3), FACILITIES.length);
    var seen = {};
    var selectedIds = [question.facilityId];
    seen[question.facilityId] = true;

    var preferredDistractors = question.distractorOrder || [];
    preferredDistractors.forEach(function (fid) {
      if (selectedIds.length < optionCount && FACILITY_MAP[fid] && !seen[fid]) {
        selectedIds.push(fid);
        seen[fid] = true;
      }
    });

    if (selectedIds.length < optionCount) {
      var fallback = shuffleArray(FACILITIES, rng);
      fallback.forEach(function (fac) {
        if (selectedIds.length < optionCount && !seen[fac.id]) {
          selectedIds.push(fac.id);
          seen[fac.id] = true;
        }
      });
    }

    var shuffledIds = shuffleArray(selectedIds, rng);
    return shuffledIds.map(function (fid) {
      return FACILITY_MAP[fid];
    });
  }

  function createInitialState(settings) {
    var cfg = settings || {};
    var mode = cfg.mode === "coop" ? "coop" : "teams";
    var difficulty = [2, 3, 4].indexOf(Number(cfg.difficulty)) >= 0 ? Number(cfg.difficulty) : 3;
    var totalQuestions = Number(cfg.totalQuestions) === 6 ? 6 : 10;
    var soundEnabled = cfg.soundEnabled !== false;

    return {
      screen: "start",
      mode: mode,
      difficulty: difficulty,
      totalQuestions: totalQuestions,
      soundEnabled: soundEnabled,
      questionQueue: [],
      currentIndex: 0,
      currentOptions: [],
      facingIndex: 0,
      currentTeam: mode === "teams" ? "red" : "all",
      wrongChoices: [],
      isLocked: false,
      miniActionDone: false,
      scores: { red: 0, blue: 0, all: 0 },
      unlockedFacilityIds: [],
      wrongRecords: []
    };
  }

  /* ========================================================================
     4. 瀏覽器語音與柔和 RPG 音效（含轉身與腳步聲，安全降級不依賴外部檔案）
     ======================================================================== */
  var audioCtx = null;

  function playTone(type) {
    if (!state.soundEnabled) {
      return;
    }
    try {
      var AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        return;
      }
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      var now = audioCtx.currentTime;
      var notes = type === "correct"
        ? [523.25, 659.25, 783.99]
        : type === "celebrate"
          ? [523.25, 659.25, 783.99, 1046.5]
          : type === "step"
            ? [220, 261.63, 293.66]
            : type === "turn"
              ? [392.0, 466.16]
              : [311.13, 277.18];

      notes.forEach(function (freq, idx) {
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = type === "wrong" || type === "step" ? "triangle" : "sine";
        var stepTime = type === "step" ? 0.14 : (type === "turn" ? 0.06 : 0.11);
        var duration = type === "turn" ? 0.12 : 0.2;
        var peak = type === "turn" ? 0.07 : (type === "step" ? 0.09 : 0.14);
        osc.frequency.setValueAtTime(freq, now + idx * stepTime);
        gain.gain.setValueAtTime(0.001, now + idx * stepTime);
        gain.gain.exponentialRampToValueAtTime(peak, now + idx * stepTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * stepTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * stepTime);
        osc.stop(now + idx * stepTime + duration + 0.02);
      });
    } catch (err) {
      /* 裝置不支援 Web Audio 時安靜降級 */
    }
  }

  function speakText(text) {
    if (!state.soundEnabled || !text) {
      return;
    }
    try {
      if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
        return;
      }
      window.speechSynthesis.cancel();
      var utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = "zh-HK";
      utterance.rate = 0.9;
      utterance.pitch = 1.05;
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      /* 裝置不支援語音合成時安靜降級 */
    }
  }

  function stopSpeech() {
    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    } catch (err) {
      /* ignore */
    }
  }

  /* ========================================================================
     5. 應用程式狀態、計時器清理與 DOM 參照
     ======================================================================== */
  var state = createInitialState();
  var pendingTimers = [];
  var dom = {};

  function scheduleTimer(callback, delayMs) {
    var id = window.setTimeout(function () {
      pendingTimers = pendingTimers.filter(function (t) {
        return t !== id;
      });
      callback();
    }, delayMs);
    pendingTimers.push(id);
    return id;
  }

  function clearPendingTimers() {
    pendingTimers.forEach(function (id) {
      window.clearTimeout(id);
    });
    pendingTimers = [];
  }

  function getCurrentQuestion() {
    return state.questionQueue[state.currentIndex] || null;
  }

  function getTeamLabel(teamKey) {
    if (teamKey === "red") {
      return "紅隊";
    }
    if (teamKey === "blue") {
      return "藍隊";
    }
    return "全班";
  }

  function getTotalEarnedStars() {
    if (state.mode === "teams") {
      return state.scores.red + state.scores.blue;
    }
    return state.scores.all;
  }

  /* ========================================================================
     6. 畫面更新（Rendering）與焦點管理
     ======================================================================== */
  function showScreen(screenName) {
    state.screen = screenName;
    var screens = {
      start: dom.screenStart,
      question: dom.screenQuestion,
      interaction: dom.screenInteraction,
      summary: dom.screenSummary
    };

    Object.keys(screens).forEach(function (key) {
      var el = screens[key];
      if (!el) {
        return;
      }
      var isTarget = key === screenName;
      el.hidden = !isTarget;
      el.classList.toggle("is-active", isTarget);
    });
  }

  function setFeedback(bannerEl, variant, symbol, text) {
    if (!bannerEl) {
      return;
    }
    bannerEl.className = "feedback-banner feedback-banner--" + variant;
    var symEl = bannerEl.querySelector(".feedback-symbol");
    var txtEl = bannerEl.querySelector(".feedback-text");
    if (symEl) {
      symEl.textContent = symbol;
    }
    if (txtEl) {
      txtEl.textContent = text;
    }
  }

  function renderStartSettings() {
    var settingButtons = document.querySelectorAll("[data-setting]");
    settingButtons.forEach(function (btn) {
      var key = btn.getAttribute("data-setting");
      var rawVal = btn.getAttribute("data-value");
      var isSelected = String(state[key]) === rawVal;
      btn.classList.toggle("is-selected", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });
  }

  function renderHud() {
    var teamText = state.mode === "teams"
      ? getTeamLabel(state.currentTeam) + "小特工出動"
      : "全班小特工齊心";

    var totalStars = getTotalEarnedStars();
    var rank = getAgentRank(totalStars, state.questionQueue.length || state.totalQuestions);

    dom.teamBadge.textContent = teamText;
    dom.teamBadge.className = "pill pill-team pill-team--" + state.currentTeam;
    dom.questionProgress.textContent = "任務 " + (state.currentIndex + 1) + " / " + state.questionQueue.length;
    dom.rankBadge.textContent = rank.label;

    dom.expLabel.textContent = "特工經驗 " + totalStars + " ★";
    dom.expFill.style.width = rank.percent + "%";

    dom.scoreBoard.innerHTML = "";
    if (state.mode === "teams") {
      var redPill = document.createElement("span");
      redPill.className = "score-pill";
      redPill.textContent = "紅隊：" + state.scores.red + " ★";
      var bluePill = document.createElement("span");
      bluePill.className = "score-pill";
      bluePill.textContent = "藍隊：" + state.scores.blue + " ★";
      dom.scoreBoard.appendChild(redPill);
      dom.scoreBoard.appendChild(bluePill);
    } else {
      var allPill = document.createElement("span");
      allPill.className = "score-pill";
      allPill.textContent = "全班星星：" + state.scores.all + " ★";
      dom.scoreBoard.appendChild(allPill);
    }

    var liveDiffButtons = document.querySelectorAll("[data-live-difficulty]");
    liveDiffButtons.forEach(function (btn) {
      var val = Number(btn.getAttribute("data-live-difficulty"));
      var selected = val === state.difficulty;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });

    var soundLabel = state.soundEnabled ? "音效：開" : "音效：關";
    dom.btnToggleSoundInGame.textContent = soundLabel;
    dom.btnToggleSoundInGame.setAttribute("aria-pressed", String(state.soundEnabled));
    if (dom.btnInteractionSound) {
      dom.btnInteractionSound.textContent = soundLabel;
      dom.btnInteractionSound.setAttribute("aria-pressed", String(state.soundEnabled));
    }
  }

  function getFacingFacility() {
    if (!state.currentOptions || state.currentOptions.length === 0) {
      return null;
    }
    var total = state.currentOptions.length;
    var safeIdx = ((state.facingIndex % total) + total) % total;
    state.facingIndex = safeIdx;
    return state.currentOptions[safeIdx] || null;
  }

  function renderStreetViewport() {
    if (!dom.streetSceneSvg) {
      return;
    }
    var facing = getFacingFacility();
    var total = state.currentOptions.length;
    var dirLabel = getDirectionLabel(state.facingIndex, total);

    dom.streetSceneSvg.innerHTML = buildStreetPovSvg(
      state.currentOptions,
      state.wrongChoices,
      state.facingIndex
    );

    if (facing && dom.povLocationTag) {
      dom.povLocationTag.textContent = "面向" + dirLabel + "：" + facing.name;
    }

    if (dom.povCompassDots) {
      dom.povCompassDots.innerHTML = "";
      state.currentOptions.forEach(function (fac, idx) {
        var dot = document.createElement("button");
        dot.type = "button";
        var isActive = idx === state.facingIndex;
        var isTried = state.wrongChoices.indexOf(fac.id) >= 0;
        dot.className = "compass-dot"
          + (isActive ? " is-active" : "")
          + (isTried ? " is-tried" : "");
        dot.textContent = isTried ? "✕" : String(idx + 1);
        dot.setAttribute("aria-label", "轉向" + getDirectionLabel(idx, total) + "：" + fac.name);
        dot.setAttribute("aria-pressed", String(isActive));
        dot.addEventListener("click", function () {
          lookAtIndex(idx, true);
        });
        dom.povCompassDots.appendChild(dot);
      });
    }

    if (dom.btnEnterFacing && facing) {
      var isFacingTried = state.wrongChoices.indexOf(facing.id) >= 0;
      dom.btnEnterFacing.disabled = isFacingTried;
      dom.btnEnterFacing.classList.toggle("is-tried", isFacingTried);
      dom.btnEnterFacing.textContent = isFacingTried
        ? "✕ 啱啱去過「" + facing.name + "」（請左右轉）"
        : "▲ 行入去「" + facing.name + "」(↑)";
    }

    if (dom.btnTurnLeft && dom.btnTurnRight) {
      var canTurn = total > 1;
      dom.btnTurnLeft.disabled = !canTurn;
      dom.btnTurnRight.disabled = !canTurn;
    }

    if (dom.optionsGrid) {
      var cards = dom.optionsGrid.querySelectorAll(".option-btn");
      cards.forEach(function (card) {
        var idx = Number(card.getAttribute("data-option-index"));
        var isFacingCard = idx === state.facingIndex;
        card.classList.toggle("is-facing", isFacingCard);
        if (!card.classList.contains("is-wrong") && !card.classList.contains("is-correct")) {
          var tag = card.querySelector(".option-state-tag");
          if (tag) {
            tag.textContent = isFacingCard ? "👀 正面向此設施・按此進入" : "▶ 轉向並出發";
          }
        }
      });
    }
  }

  function playTurnAnimation(directionClass) {
    if (!dom.streetPovStage) {
      return;
    }
    dom.streetPovStage.classList.remove("is-turning-left", "is-turning-right", "is-bumping");
    void dom.streetPovStage.offsetWidth;
    dom.streetPovStage.classList.add(directionClass);
  }

  function turnCamera(delta, announce) {
    if (state.isLocked || state.screen !== "question") {
      return;
    }
    var total = state.currentOptions.length;
    if (total <= 1) {
      return;
    }
    state.facingIndex = (state.facingIndex + delta + total) % total;
    var facing = getFacingFacility();
    var dirText = delta < 0 ? "向左轉" : "向右轉";

    playTurnAnimation(delta < 0 ? "is-turning-left" : "is-turning-right");
    playTone("turn");
    renderStreetViewport();

    if (facing && announce) {
      var isTried = state.wrongChoices.indexOf(facing.id) >= 0;
      var msg = isTried
        ? "我" + dirText + "望到「" + facing.name + "」，不過啱啱試過唔係呢度喎，再轉下先！"
        : "我" + dirText + "望到前面係「" + facing.name + "」！如果係呢度，就按「▲ 行入去」！";
      setFeedback(dom.questionFeedback, isTried ? "wrong" : "neutral", isTried ? "✕" : "👀", msg);
      speakText(dirText + "，前面係" + facing.name + (isTried ? "，啱啱去過喇" : ""));
    }
  }

  function lookAtIndex(targetIndex, announce) {
    if (state.isLocked || state.screen !== "question") {
      return;
    }
    var total = state.currentOptions.length;
    if (targetIndex < 0 || targetIndex >= total || targetIndex === state.facingIndex) {
      return;
    }
    var delta = targetIndex > state.facingIndex ? 1 : -1;
    state.facingIndex = targetIndex;
    var facing = getFacingFacility();
    var dirLabel = getDirectionLabel(targetIndex, total);

    playTurnAnimation(delta < 0 ? "is-turning-left" : "is-turning-right");
    playTone("turn");
    renderStreetViewport();

    if (facing && announce) {
      var isTried = state.wrongChoices.indexOf(facing.id) >= 0;
      var msg = isTried
        ? "我望向" + dirLabel + "嘅「" + facing.name + "」，啱啱去過呢度喇！"
        : "我望向" + dirLabel + "，前面係「" + facing.name + "」！";
      setFeedback(dom.questionFeedback, isTried ? "wrong" : "neutral", isTried ? "✕" : "👀", msg);
      speakText("望向" + dirLabel + "，前面係" + facing.name);
    }
  }

  function enterFacedFacility() {
    if (state.isLocked || state.screen !== "question") {
      return;
    }
    var facing = getFacingFacility();
    if (!facing) {
      return;
    }
    var matchingBtn = dom.optionsGrid
      ? dom.optionsGrid.querySelector('[data-option-index="' + state.facingIndex + '"]')
      : null;
    handleOptionSelect(facing.id, matchingBtn);
  }

  function renderOptions() {
    var grid = dom.optionsGrid;
    grid.innerHTML = "";
    grid.className = "options-grid options-grid--" + state.currentOptions.length;

    state.currentOptions.forEach(function (facility, index) {
      var isWrong = state.wrongChoices.indexOf(facility.id) >= 0;
      var isFacing = index === state.facingIndex;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn"
        + (isWrong ? " is-wrong" : "")
        + (isFacing && !isWrong ? " is-facing" : "");
      btn.setAttribute("data-facility-id", facility.id);
      btn.setAttribute("data-option-index", String(index));
      btn.disabled = isWrong;

      var keyBadge = document.createElement("span");
      keyBadge.className = "option-key";
      keyBadge.setAttribute("aria-hidden", "true");
      keyBadge.textContent = String(index + 1);

      var artBox = document.createElement("span");
      artBox.className = "option-art";
      artBox.innerHTML = ILLUSTRATIONS[facility.svgKey] || "";

      var textWrap = document.createElement("span");
      textWrap.className = "option-text-wrap";

      var nameEl = document.createElement("span");
      nameEl.className = "option-name";
      nameEl.textContent = "行去 " + facility.name;

      var tagEl = document.createElement("span");
      tagEl.className = "option-state-tag";
      tagEl.textContent = isWrong
        ? "✕ 啱啱去過，再揀其他"
        : (isFacing ? "👀 正面向此設施・按此進入" : "▶ 轉向並出發");

      textWrap.appendChild(nameEl);
      textWrap.appendChild(tagEl);

      btn.appendChild(keyBadge);
      btn.appendChild(artBox);
      btn.appendChild(textWrap);

      btn.addEventListener("click", function () {
        state.facingIndex = index;
        handleOptionSelect(facility.id, btn);
      });

      grid.appendChild(btn);
    });
  }

  function renderQuestionScreen(optionsAlreadyBuilt) {
    var question = getCurrentQuestion();
    if (!question) {
      showSummaryScreen();
      return;
    }

    if (!optionsAlreadyBuilt) {
      state.currentOptions = generateOptions(question, state.difficulty);
      state.facingIndex = Math.floor(state.currentOptions.length / 2);
    }

    showScreen("question");
    renderHud();

    dom.streetPovStage.className = "pov-stage";
    dom.questionItemSvg.innerHTML = ILLUSTRATIONS[question.itemSvgKey] || "";
    dom.questionItemName.textContent = question.itemName || "任務物品";
    dom.questionSpeaker.textContent = getTeamLabel(state.currentTeam) + "小特工（我）";
    dom.questionPrompt.textContent = question.prompt;

    renderOptions();
    renderStreetViewport();

    var facing = getFacingFacility();
    var facingHint = facing
      ? "我而家面向「" + facing.name + "」！可以按「◀ 向左轉 / 向右轉 ▶」四圍望香港街頭！"
      : "我企喺香港社區大道，左右望下邊度可以完成任務！";
    setFeedback(dom.questionFeedback, "neutral", "★", facingHint);

    dom.questionPrompt.focus();
    speakText(question.prompt);
  }

  function enterInteractionScreen() {
    var question = getCurrentQuestion();
    if (!question) {
      return;
    }
    var facility = FACILITY_MAP[question.facilityId];
    var rank = getAgentRank(getTotalEarnedStars(), state.questionQueue.length || state.totalQuestions);
    state.miniActionDone = false;
    state.isLocked = false;

    showScreen("interaction");

    dom.interactionTeamBadge.textContent = getTeamLabel(state.currentTeam) + "小特工";
    dom.interactionTeamBadge.className = "pill pill-team pill-team--" + state.currentTeam;
    dom.interactionProgress.textContent = "任務 " + (state.currentIndex + 1) + " / " + state.questionQueue.length;
    dom.interactionRankBadge.textContent = rank.label;
    dom.interactionLocationTag.textContent = "已到達：" + facility.locationName;

    dom.interactionNpcTag.textContent = facility.npcName;
    dom.interactionTitle.textContent = "我到達「" + facility.name + "」喇！";
    dom.interactionStageSvg.className = "interaction-stage";
    dom.interactionStageSvg.innerHTML = ILLUSTRATIONS[facility.miniAction.beforeSvgKey] || "";
    dom.interactionInstruction.textContent = facility.miniAction.instruction;

    setFeedback(
      dom.interactionFeedback,
      "neutral",
      "▶",
      "我企喺前面準備好喇！按下面嘅行動大按鈕完成任務！"
    );

    dom.btnDoAction.disabled = false;
    dom.btnDoAction.textContent = facility.miniAction.buttonLabel;
    dom.btnNextQuestion.hidden = true;
    dom.btnNextQuestion.disabled = true;

    renderHud();
    dom.btnDoAction.focus();
    speakText(facility.miniAction.instruction);
  }

  function showSummaryScreen() {
    clearPendingTimers();
    state.isLocked = false;
    showScreen("summary");

    var isPerfect = state.wrongRecords.length === 0;
    var finalRank = getAgentRank(getTotalEarnedStars(), state.questionQueue.length || state.totalQuestions);

    dom.summaryBanner.className = isPerfect
      ? "summary-banner summary-banner--perfect"
      : "summary-banner";
    dom.summaryRankPill.textContent = "最終特工稱號：" + finalRank.label;

    if (isPerfect) {
      dom.summaryEyebrow.textContent = "全對滿分・特工大滿貫";
      dom.summaryTitle.textContent = "全對滿分！全部一擊即中！";
      dom.summarySubtitle.textContent = "我們全部 " + state.questionQueue.length + " 個第一身社區任務都一次搵啱，零失誤大成功！";
      playTone("celebrate");
      speakText("恭喜晒！全對滿分！全部社區任務一次搵啱，獲得" + finalRank.title + "稱號！");
    } else {
      dom.summaryEyebrow.textContent = "社區冒險大成功";
      dom.summaryTitle.textContent = "全部 " + state.questionQueue.length + " 個任務完成！";
      dom.summarySubtitle.textContent = "大家都好勇敢探索香港社區，一齊睇下戰績同社區通行證印章啦！";
      playTone("celebrate");
      speakText("全部社區任務完成！獲得" + finalRank.title + "稱號，一齊睇下得分啦！");
    }

    dom.summaryScores.innerHTML = "";
    if (state.mode === "teams") {
      var teamsInfo = [
        { key: "red", label: "紅隊小特工總星數", value: state.scores.red },
        { key: "blue", label: "藍隊小特工總星數", value: state.scores.blue }
      ];
      teamsInfo.forEach(function (t) {
        var card = document.createElement("div");
        card.className = "summary-score-card summary-score-card--" + t.key;
        card.innerHTML = '<p class="summary-score-label">' + t.label + '</p>'
          + '<p class="summary-score-value">' + t.value + ' 粒星 ★</p>';
        dom.summaryScores.appendChild(card);
      });
    } else {
      var coopCard = document.createElement("div");
      coopCard.className = "summary-score-card summary-score-card--all";
      coopCard.innerHTML = '<p class="summary-score-label">全班合作冒險總星數</p>'
        + '<p class="summary-score-value">' + state.scores.all + ' 粒星 ★</p>';
      dom.summaryScores.appendChild(coopCard);
    }

    dom.summaryBadges.innerHTML = "";
    FACILITIES.forEach(function (facility) {
      var unlocked = state.unlockedFacilityIds.indexOf(facility.id) >= 0;
      var card = document.createElement("div");
      card.className = "badge-card " + (unlocked ? "is-unlocked" : "is-locked");
      card.innerHTML = '<div class="badge-art">' + ILLUSTRATIONS[facility.svgKey] + '</div>'
        + '<div class="badge-name">' + facility.name + '</div>'
        + '<div class="badge-status">' + (unlocked ? "✔ 通行證已蓋章" : "尚未到訪") + '</div>';
      dom.summaryBadges.appendChild(card);
    });

    dom.summaryWrongList.innerHTML = "";
    if (state.wrongRecords.length === 0) {
      var emptyMsg = document.createElement("p");
      emptyMsg.className = "wrong-empty";
      emptyMsg.textContent = "✔ 本局零錯誤，毋須錯題重溫，所有社區路線都一次行啱！";
      dom.summaryWrongList.appendChild(emptyMsg);
    } else {
      state.wrongRecords.forEach(function (rec, idx) {
        var fac = FACILITY_MAP[rec.correctFacilityId];
        var item = document.createElement("div");
        item.className = "wrong-item";

        var art = document.createElement("div");
        art.className = "wrong-item-art";
        art.innerHTML = fac ? ILLUSTRATIONS[fac.svgKey] : "";

        var body = document.createElement("div");
        body.className = "wrong-item-body";

        var promptP = document.createElement("p");
        promptP.className = "wrong-item-prompt";
        promptP.textContent = (idx + 1) + ". " + rec.prompt;

        var metaP = document.createElement("p");
        metaP.className = "wrong-item-meta";
        metaP.textContent = "✔ 正確目的地：" + rec.correctFacilityName
          + " ｜ ✕ 曾行錯去：" + rec.wrongFacilityNames.join("、");

        body.appendChild(promptP);
        body.appendChild(metaP);
        item.appendChild(art);
        item.appendChild(body);
        dom.summaryWrongList.appendChild(item);
      });
    }

    dom.summaryTitle.focus();
  }

  /* ========================================================================
     7. 作答鎖定、第一身走路轉場、計分、下一題與新一局重置
     ======================================================================== */
  function handleOptionSelect(facilityId, clickedBtn) {
    if (state.isLocked || state.screen !== "question") {
      return;
    }
    if (state.wrongChoices.indexOf(facilityId) >= 0) {
      return;
    }

    var question = getCurrentQuestion();
    if (!question) {
      return;
    }

    for (var i = 0; i < state.currentOptions.length; i += 1) {
      if (state.currentOptions[i].id === facilityId) {
        state.facingIndex = i;
        break;
      }
    }

    state.isLocked = true;

    if (facilityId === question.facilityId) {
      renderStreetViewport();

      var allOptionBtns = dom.optionsGrid.querySelectorAll(".option-btn");
      allOptionBtns.forEach(function (b) {
        b.disabled = true;
      });
      if (dom.btnTurnLeft) {
        dom.btnTurnLeft.disabled = true;
      }
      if (dom.btnTurnRight) {
        dom.btnTurnRight.disabled = true;
      }
      if (dom.btnEnterFacing) {
        dom.btnEnterFacing.disabled = true;
      }

      if (clickedBtn) {
        clickedBtn.classList.add("is-correct");
        var tag = clickedBtn.querySelector(".option-state-tag");
        if (tag) {
          tag.textContent = "✔ 行啱路！出發中…";
        }
      }

      var correctFac = FACILITY_MAP[facilityId];
      dom.povLocationTag.textContent = "正在行入：" + correctFac.name + "……";
      dom.streetPovStage.classList.remove("is-bumping", "is-turning-left", "is-turning-right");
      dom.streetPovStage.classList.add("is-walking");

      setFeedback(
        dom.questionFeedback,
        "correct",
        "✔",
        "行啱路喇！我向住「" + correctFac.name + "」行入去做小任務！"
      );
      playTone("step");
      speakText("行啱路喇！依家行入" + correctFac.name + "！");

      scheduleTimer(function () {
        enterInteractionScreen();
      }, 820);
    } else {
      state.wrongChoices.push(facilityId);

      if (clickedBtn) {
        clickedBtn.disabled = true;
        clickedBtn.classList.remove("is-facing");
        clickedBtn.classList.add("is-wrong");
        var wrongTag = clickedBtn.querySelector(".option-state-tag");
        if (wrongTag) {
          wrongTag.textContent = "✕ 啱啱去過，再揀其他";
        }
      }

      renderStreetViewport();

      var wrongFac = FACILITY_MAP[facilityId];
      dom.streetPovStage.classList.remove("is-bumping", "is-turning-left", "is-turning-right");
      void dom.streetPovStage.offsetWidth;
      dom.streetPovStage.classList.add("is-bumping");

      setFeedback(
        dom.questionFeedback,
        "wrong",
        "✕",
        wrongFac.wrongRemark + " " + question.hintText
      );
      playTone("wrong");
      speakText(wrongFac.wrongRemark + question.hintText);

      if (dom.btnTurnRight && !dom.btnTurnRight.disabled) {
        dom.btnTurnRight.focus();
      } else {
        var nextAvailable = dom.optionsGrid.querySelector(".option-btn:not(:disabled)");
        if (nextAvailable) {
          nextAvailable.focus();
        }
      }

      scheduleTimer(function () {
        state.isLocked = false;
      }, 280);
    }
  }

  function handleMiniAction() {
    if (state.isLocked || state.screen !== "interaction" || state.miniActionDone) {
      return;
    }

    state.isLocked = true;
    state.miniActionDone = true;

    var question = getCurrentQuestion();
    if (!question) {
      return;
    }
    var facility = FACILITY_MAP[question.facilityId];
    var hadWrongAttempts = state.wrongChoices.length > 0;
    var earnedStars = hadWrongAttempts ? 1 : 2;
    var prevRank = getAgentRank(getTotalEarnedStars(), state.questionQueue.length || state.totalQuestions);

    state.scores[state.currentTeam] += earnedStars;
    var nextRank = getAgentRank(getTotalEarnedStars(), state.questionQueue.length || state.totalQuestions);
    var leveledUp = nextRank.level > prevRank.level;

    if (state.unlockedFacilityIds.indexOf(facility.id) < 0) {
      state.unlockedFacilityIds.push(facility.id);
    }

    if (hadWrongAttempts) {
      var wrongNames = state.wrongChoices.map(function (wid) {
        return FACILITY_MAP[wid] ? FACILITY_MAP[wid].name : wid;
      });
      state.wrongRecords.push({
        questionId: question.id,
        prompt: question.prompt,
        correctFacilityId: facility.id,
        correctFacilityName: facility.name,
        wrongFacilityNames: wrongNames,
        team: state.currentTeam
      });
    }

    dom.interactionRankBadge.textContent = nextRank.label;
    dom.interactionStageSvg.innerHTML = ILLUSTRATIONS[facility.miniAction.afterSvgKey] || "";
    dom.interactionStageSvg.classList.add("is-celebrating");
    dom.btnDoAction.disabled = true;
    dom.btnDoAction.textContent = "✔ 小任務已完成";

    var rewardLabel = hadWrongAttempts
      ? "再試後過關，獲得 +" + earnedStars + " 粒經驗星！"
      : "一次搵啱目的地，獲得 +" + earnedStars + " 粒經驗星！";
    var rankNotice = leveledUp ? " 升級成為「" + nextRank.label + "」！" : "";

    setFeedback(
      dom.interactionFeedback,
      "correct",
      "✔",
      facility.miniAction.doneText + " " + getTeamLabel(state.currentTeam) + rewardLabel + rankNotice
    );

    playTone("celebrate");
    speakText(facility.miniAction.doneText + (leveledUp ? ("恭喜升級成為" + nextRank.title + "！") : ""));

    var isLastQuestion = state.currentIndex >= state.questionQueue.length - 1;
    dom.btnNextQuestion.textContent = isLastQuestion ? "▶ 查看冒險總結與通行證" : "▶ 繼續出發（下一個任務）";
    dom.btnNextQuestion.hidden = false;
    dom.btnNextQuestion.disabled = false;
    dom.btnNextQuestion.focus();

    scheduleTimer(function () {
      state.isLocked = false;
    }, 220);
  }

  function advanceToNextQuestion() {
    if (state.isLocked || state.screen !== "interaction" || !state.miniActionDone) {
      return;
    }

    state.isLocked = true;
    clearPendingTimers();
    stopSpeech();

    state.currentIndex += 1;

    if (state.currentIndex >= state.questionQueue.length) {
      showSummaryScreen();
      return;
    }

    if (state.mode === "teams") {
      state.currentTeam = state.currentIndex % 2 === 0 ? "red" : "blue";
    } else {
      state.currentTeam = "all";
    }

    state.wrongChoices = [];
    state.miniActionDone = false;
    state.isLocked = false;

    renderQuestionScreen(false);
  }

  function startNewGame() {
    clearPendingTimers();
    stopSpeech();

    var fresh = createInitialState({
      mode: state.mode,
      difficulty: state.difficulty,
      totalQuestions: state.totalQuestions,
      soundEnabled: state.soundEnabled
    });
    fresh.questionQueue = generateQuestionQueue(fresh.totalQuestions);
    state = fresh;

    renderQuestionScreen(false);
  }

  function returnToStartScreen() {
    clearPendingTimers();
    stopSpeech();

    var preserved = createInitialState({
      mode: state.mode,
      difficulty: state.difficulty,
      totalQuestions: state.totalQuestions,
      soundEnabled: state.soundEnabled
    });
    state = preserved;

    renderStartSettings();
    showScreen("start");
    dom.btnStartGame.focus();
  }

  function changeLiveDifficulty(newDifficulty) {
    if (state.isLocked || state.screen !== "question") {
      return;
    }
    var level = Number(newDifficulty);
    if ([2, 3, 4].indexOf(level) < 0 || level === state.difficulty) {
      return;
    }
    state.difficulty = level;
    state.wrongChoices = [];
    renderQuestionScreen(false);
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    if (!state.soundEnabled) {
      stopSpeech();
    }
    renderHud();
  }

  /* ========================================================================
     8. 事件綁定與完整鍵盤操作支援（←/→ 左右轉身、↑ 行入去、1-4 直接出發、R 重聽）
     ======================================================================== */
  function handleGlobalKeyDown(event) {
    if (event.repeat) {
      return;
    }

    if (event.key === "r" || event.key === "R") {
      var currentQ = getCurrentQuestion();
      if (state.screen === "question" && currentQ) {
        speakText(currentQ.prompt);
      } else if (state.screen === "interaction" && currentQ) {
        var fac = FACILITY_MAP[currentQ.facilityId];
        if (fac) {
          speakText(state.miniActionDone ? fac.miniAction.doneText : fac.miniAction.instruction);
        }
      }
      return;
    }

    if (state.screen === "question") {
      if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") {
        event.preventDefault();
        turnCamera(-1, true);
        return;
      }

      if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") {
        event.preventDefault();
        turnCamera(1, true);
        return;
      }

      if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
        event.preventDefault();
        enterFacedFacility();
        return;
      }

      if (/^[1-4]$/.test(event.key)) {
        var idx = Number(event.key) - 1;
        var targetBtn = dom.optionsGrid.querySelector('[data-option-index="' + idx + '"]');
        if (targetBtn && !targetBtn.disabled) {
          event.preventDefault();
          state.facingIndex = idx;
          targetBtn.focus();
          handleOptionSelect(targetBtn.getAttribute("data-facility-id"), targetBtn);
        }
      }
    }
  }

  function bindEvents() {
    var settingButtons = document.querySelectorAll("[data-setting]");
    settingButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-setting");
        var rawVal = btn.getAttribute("data-value");
        if (key === "soundEnabled") {
          state.soundEnabled = rawVal === "true";
        } else if (key === "difficulty" || key === "totalQuestions") {
          state[key] = Number(rawVal);
        } else {
          state[key] = rawVal;
        }
        renderStartSettings();
      });
    });

    dom.btnStartGame.addEventListener("click", startNewGame);

    dom.btnTurnLeft.addEventListener("click", function () {
      turnCamera(-1, true);
    });
    dom.btnTurnRight.addEventListener("click", function () {
      turnCamera(1, true);
    });
    dom.btnEnterFacing.addEventListener("click", enterFacedFacility);

    var liveDiffButtons = document.querySelectorAll("[data-live-difficulty]");
    liveDiffButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        changeLiveDifficulty(btn.getAttribute("data-live-difficulty"));
      });
    });

    dom.btnRepeatSpeech.addEventListener("click", function () {
      var q = getCurrentQuestion();
      if (q) {
        speakText(q.prompt);
      }
    });

    dom.btnToggleSoundInGame.addEventListener("click", toggleSound);
    dom.btnBackHome.addEventListener("click", returnToStartScreen);

    dom.btnInteractionRepeat.addEventListener("click", function () {
      var q = getCurrentQuestion();
      if (q && FACILITY_MAP[q.facilityId]) {
        var fac = FACILITY_MAP[q.facilityId];
        speakText(state.miniActionDone ? fac.miniAction.doneText : fac.miniAction.instruction);
      }
    });
    dom.btnInteractionSound.addEventListener("click", toggleSound);
    dom.btnInteractionHome.addEventListener("click", returnToStartScreen);
    dom.btnDoAction.addEventListener("click", handleMiniAction);
    dom.btnNextQuestion.addEventListener("click", advanceToNextQuestion);

    dom.btnPlayAgain.addEventListener("click", startNewGame);
    dom.btnSummaryHome.addEventListener("click", returnToStartScreen);

    document.addEventListener("keydown", handleGlobalKeyDown);
  }

  function initDom() {
    dom = {
      screenStart: document.getElementById("screen-start"),
      screenQuestion: document.getElementById("screen-question"),
      screenInteraction: document.getElementById("screen-interaction"),
      screenSummary: document.getElementById("screen-summary"),

      startHeroSvg: document.getElementById("start-hero-svg"),
      btnStartGame: document.getElementById("btn-start-game"),

      teamBadge: document.getElementById("team-badge"),
      questionProgress: document.getElementById("question-progress"),
      rankBadge: document.getElementById("rank-badge"),
      scoreBoard: document.getElementById("score-board"),
      btnRepeatSpeech: document.getElementById("btn-repeat-speech"),
      btnToggleSoundInGame: document.getElementById("btn-toggle-sound-ingame"),
      btnBackHome: document.getElementById("btn-back-home"),

      povLocationTag: document.getElementById("pov-location-tag"),
      povCompassDots: document.getElementById("pov-compass-dots"),
      expLabel: document.getElementById("exp-label"),
      expFill: document.getElementById("exp-fill"),
      streetPovStage: document.getElementById("street-pov-stage"),
      streetSceneSvg: document.getElementById("street-scene-svg"),
      btnTurnLeft: document.getElementById("btn-turn-left"),
      btnEnterFacing: document.getElementById("btn-enter-facing"),
      btnTurnRight: document.getElementById("btn-turn-right"),
      questionItemSvg: document.getElementById("question-item-svg"),
      questionItemName: document.getElementById("question-item-name"),
      questionSpeaker: document.getElementById("question-speaker"),
      questionPrompt: document.getElementById("question-prompt"),
      questionFeedback: document.getElementById("question-feedback"),
      optionsGrid: document.getElementById("options-grid"),

      interactionTeamBadge: document.getElementById("interaction-team-badge"),
      interactionProgress: document.getElementById("interaction-progress"),
      interactionRankBadge: document.getElementById("interaction-rank-badge"),
      btnInteractionRepeat: document.getElementById("btn-interaction-repeat"),
      btnInteractionSound: document.getElementById("btn-interaction-sound"),
      btnInteractionHome: document.getElementById("btn-interaction-home"),
      interactionLocationTag: document.getElementById("interaction-location-tag"),
      interactionNpcTag: document.getElementById("interaction-npc-tag"),
      interactionTitle: document.getElementById("interaction-title"),
      interactionStageSvg: document.getElementById("interaction-stage-svg"),
      interactionInstruction: document.getElementById("interaction-instruction"),
      interactionFeedback: document.getElementById("interaction-feedback"),
      btnDoAction: document.getElementById("btn-do-action"),
      btnNextQuestion: document.getElementById("btn-next-question"),

      summaryBanner: document.getElementById("summary-banner"),
      summaryEyebrow: document.getElementById("summary-eyebrow"),
      summaryTitle: document.getElementById("summary-title"),
      summarySubtitle: document.getElementById("summary-subtitle"),
      summaryRankPill: document.getElementById("summary-rank-pill"),
      summaryScores: document.getElementById("summary-scores"),
      summaryBadges: document.getElementById("summary-badges"),
      summaryWrongList: document.getElementById("summary-wrong-list"),
      btnPlayAgain: document.getElementById("btn-play-again"),
      btnSummaryHome: document.getElementById("btn-summary-home")
    };

    if (dom.startHeroSvg) {
      dom.startHeroSvg.innerHTML = ILLUSTRATIONS.hero_hk;
    }
    renderStartSettings();
    bindEvents();
    showScreen("start");
  }

  /* 匯出純邏輯供測試檢視，同時支援一般瀏覽器執行 */
  if (typeof window !== "undefined") {
    window.HKCommunityGame = {
      FACILITIES: FACILITIES,
      QUESTIONS: QUESTIONS,
      ILLUSTRATIONS: ILLUSTRATIONS,
      createInitialState: createInitialState,
      generateQuestionQueue: generateQuestionQueue,
      generateOptions: generateOptions,
      getAgentRank: getAgentRank,
      getDirectionLabel: getDirectionLabel,
      buildStreetPovSvg: buildStreetPovSvg
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initDom);
    } else {
      initDom();
    }
  }
})();

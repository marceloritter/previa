/* Países do campo WhatsApp: código, máscara nacional (0 = dígito) e bandeira simplificada (SVG 20×14).
   Máscaras com "|" têm alternativas por quantidade de dígitos (ex.: Brasil fixo × celular). */
window.RTTR_PAISES = (function () {
  var h = function (cores) { /* faixas horizontais */
    var n = cores.length, s = "";
    for (var i = 0; i < n; i++) s += '<rect y="' + (14 / n * i) + '" width="20" height="' + (14 / n + .05) + '" fill="' + cores[i] + '"/>';
    return s;
  };
  var v = function (cores) { /* faixas verticais */
    var n = cores.length, s = "";
    for (var i = 0; i < n; i++) s += '<rect x="' + (20 / n * i) + '" width="' + (20 / n + .05) + '" height="14" fill="' + cores[i] + '"/>';
    return s;
  };
  var listras = function (a, b, n) { var c = []; for (var i = 0; i < n; i++) c.push(i % 2 ? b : a); return h(c); };
  return [
    { id: "BR", nome: "Brasil", ddi: "55", mask: "(00) 0000-0000|(00) 00000-0000", ex: "(00) 00000-0000",
      svg: '<rect width="20" height="14" fill="#009C3B"/><path d="M10 1.6 18.2 7 10 12.4 1.8 7z" fill="#FFDF00"/><circle cx="10" cy="7" r="3.3" fill="#002776"/><path d="M6.9 6.4q3.4-.9 6.1 1.1" stroke="#fff" stroke-width=".7" fill="none"/>' },
    { id: "PT", nome: "Portugal", ddi: "351", mask: "000 000 000",
      svg: '<rect width="8" height="14" fill="#046A38"/><rect x="8" width="12" height="14" fill="#DA291C"/><circle cx="8" cy="7" r="2.6" fill="#FFE900"/><circle cx="8" cy="7" r="1.4" fill="#DA291C"/>' },
    { id: "US", nome: "Estados Unidos", ddi: "1", mask: "(000) 000-0000",
      svg: listras("#B22234", "#fff", 7) + '<rect width="9" height="7.6" fill="#3C3B6E"/>' },
    { id: "CA", nome: "Canadá", ddi: "1", mask: "(000) 000-0000",
      svg: v(["#D52B1E", "#fff", "#fff", "#D52B1E"]) + '<path d="M10 3.6l.9 1.8 1.4-.5-.5 2.4 1.2-.6-.3 1.5-2.1.2.2 1.9h-1.6l.2-1.9-2.1-.2-.3-1.5 1.2.6-.5-2.4 1.4.5z" fill="#D52B1E"/>' },
    { id: "AR", nome: "Argentina", ddi: "54", mask: "0 00 0000-0000", ex: "9 00 0000-0000",
      svg: h(["#74ACDF", "#fff", "#74ACDF"]) + '<circle cx="10" cy="7" r="1.5" fill="#F6B40E"/>' },
    { id: "UY", nome: "Uruguai", ddi: "598", mask: "00 000 000",
      svg: listras("#fff", "#0038A8", 9) + '<rect width="8" height="7.8" fill="#fff"/><circle cx="4" cy="3.9" r="2" fill="#FCD116"/>' },
    { id: "PY", nome: "Paraguai", ddi: "595", mask: "000 000 000",
      svg: h(["#D52B1E", "#fff", "#0038A8"]) },
    { id: "CL", nome: "Chile", ddi: "56", mask: "0 0000 0000",
      svg: h(["#fff", "#D52B1E"]) + '<rect width="7" height="7" fill="#0039A6"/><circle cx="3.5" cy="3.5" r="1.3" fill="#fff"/>' },
    { id: "MX", nome: "México", ddi: "52", mask: "00 0000 0000",
      svg: v(["#006847", "#fff", "#CE1126"]) + '<circle cx="10" cy="7" r="1.6" fill="#8C6A3E"/>' },
    { id: "CO", nome: "Colômbia", ddi: "57", mask: "000 000 0000",
      svg: '<rect width="20" height="7" fill="#FCD116"/><rect y="7" width="20" height="3.5" fill="#003893"/><rect y="10.5" width="20" height="3.5" fill="#CE1126"/>' },
    { id: "PE", nome: "Peru", ddi: "51", mask: "000 000 000",
      svg: v(["#D91023", "#fff", "#D91023"]) },
    { id: "ES", nome: "Espanha", ddi: "34", mask: "000 00 00 00",
      svg: '<rect width="20" height="14" fill="#AA151B"/><rect y="3.5" width="20" height="7" fill="#F1BF00"/>' },
    { id: "IT", nome: "Itália", ddi: "39", mask: "000 000 000|000 000 0000",
      svg: v(["#009246", "#fff", "#CE2B37"]) },
    { id: "FR", nome: "França", ddi: "33", mask: "0 00 00 00 00",
      svg: v(["#002395", "#fff", "#ED2939"]) },
    { id: "DE", nome: "Alemanha", ddi: "49", mask: "000 0000000|0000 0000000",
      svg: h(["#000", "#DD0000", "#FFCE00"]) },
    { id: "GB", nome: "Reino Unido", ddi: "44", mask: "0000 000000",
      svg: '<rect width="20" height="14" fill="#012169"/><path d="M0 0l20 14M20 0 0 14" stroke="#fff" stroke-width="2.8"/><path d="M0 0l20 14M20 0 0 14" stroke="#C8102E" stroke-width="1"/><path d="M10 0v14M0 7h20" stroke="#fff" stroke-width="4.2"/><path d="M10 0v14M0 7h20" stroke="#C8102E" stroke-width="2.4"/>' },
    { id: "XX", nome: "Outro país", ddi: "", mask: "", ex: "DDI + número",
      svg: '<rect width="20" height="14" fill="#3A3A3A"/><circle cx="10" cy="7" r="4.6" fill="none" stroke="#bbb" stroke-width=".8"/><path d="M5.4 7h9.2M10 2.4q-3 4.6 0 9.2q3-4.6 0-9.2" fill="none" stroke="#bbb" stroke-width=".8"/>' }
  ];
})();

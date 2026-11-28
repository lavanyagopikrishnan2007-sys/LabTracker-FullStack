export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    colors: { brand: { 50:"#eff8ff",100:"#dbeefe",500:"#2693d1",600:"#167bb8",700:"#155f91" } },
    boxShadow: { soft:"0 8px 30px rgba(15,23,42,.06)" }
  }},
  plugins: []
};
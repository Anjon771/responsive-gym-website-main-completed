{
  const $ = (id) => document.getElementById(id);
  const bmi = () => {
    const cm = +$("cm").value, w = +$("w").value, ok = cm >= 120 && cm <= 230 && w >= 30 && w <= 250;
    const v = ok ? w / (cm / 100) ** 2 : 0, r = Math.round(v * 10) / 10;
    $("bv").textContent = ok ? r.toFixed(1) : "";
    $("bt").textContent = !ok ? "Enter a height from 120 to 230 cm and a weight from 30 to 250 kg." : r < 18.5 ? "Below the usual adult range." : r < 25 ? "Inside the usual adult range." : r < 30 ? "A little above the usual adult range." : "Above the usual adult range. A doctor can tell you what that means for you.";
    if (ok) $("pt").style.left = Math.min(100, Math.max(0, (v - 15) * 4)) + "%";
  };
  $("bf").oninput = bmi; $("bf").onsubmit = (e) => e.preventDefault(); bmi();
}

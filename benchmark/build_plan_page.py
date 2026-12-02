#!/usr/bin/env python3
"""Builds mokha-plan.html, the 30-day plan as its own page, from plan_30d.json."""
import json, os, html
HERE = os.path.dirname(os.path.abspath(__file__))
plan = json.load(open(os.path.join(HERE, "plan_30d.json"), encoding="utf8"))
weeks = {}
for p in plan:
    weeks.setdefault(p["week"], []).append(p)
esc = html.escape
cards = []
for w, items in weeks.items():
    lis = []
    for n, p in enumerate(items, 1):
        lis.append(f'''<li class="task"><div class="tn">{n}</div><div class="tb">
  <div class="tp"><span class="chip">{esc(p["platform"])}</span><span class="day">{esc(p["day"])}</span></div>
  <h3>{esc(p["task"])}</h3>
  <dl>
    <dt>الشكل المقترح</dt><dd>{esc(p["format"])}</dd>
    <dt>لماذا؟</dt><dd>{esc(p["basis"])}</dd>
    <dt>كيف نعرف أنها نجحت؟</dt><dd>{esc(p["kpi"])}</dd>
  </dl></div></li>''')
    cards.append(f'<details class="week" open><summary><span>{esc(w)}</span><span class="cnt">{len(items)} مهام</span></summary><ol class="tasks">{"".join(lis)}</ol></details>')
page = f'''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>خطة 30 يومًا لمركز المخا</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Noto+Kufi+Arabic:wght@600;800&display=swap">
<style>
:root{{color-scheme:light;--bg:#ffffff;--surface:#f7f9fc;--ink:#14213d;--ink2:#3d4a5c;--line:#d5dde8;--accent:#0b5cad;--accent-soft:#e2eefb;--ok:#0b6b0b;
--display:"Noto Kufi Arabic","IBM Plex Sans Arabic",Tahoma,sans-serif;--body:"IBM Plex Sans Arabic",Tahoma,"Segoe UI",sans-serif}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--ink);font-family:var(--body);font-size:16px;line-height:1.8;direction:rtl}}
.wrap{{max-width:900px;margin:0 auto;padding-block:28px 60px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:flex;flex-direction:column;gap:22px}}
a{{color:var(--accent)}}
.back{{font-weight:600;text-decoration:none;align-self:flex-start;border:1px solid var(--line);border-radius:999px;padding:6px 14px;background:var(--surface)}}
h1{{font-family:var(--display);font-weight:800;font-size:clamp(26px,4vw,34px);line-height:1.35;margin:0}}
.lead{{color:var(--ink2);margin:0;max-width:70ch}}
.howto{{background:var(--accent-soft);border-radius:12px;padding:14px 18px;font-size:15px}}
.howto b{{color:var(--accent)}}
.week{{border:1px solid var(--line);border-radius:14px;background:var(--surface)}}
.week summary{{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 18px;font-family:var(--display);font-weight:800;font-size:20px}}
.week summary::-webkit-details-marker{{display:none}}
.cnt{{font-family:var(--body);font-size:14px;font-weight:600;color:var(--ink2);background:#fff;border:1px solid var(--line);border-radius:999px;padding:2px 12px;white-space:nowrap}}
.tasks{{list-style:none;margin:0;padding:4px 14px 16px;display:flex;flex-direction:column;gap:12px}}
.task{{display:flex;gap:14px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px}}
.tn{{flex:0 0 36px;height:36px;border-radius:50%;background:var(--accent);color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}}
.tb{{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1}}
.tp{{display:flex;flex-wrap:wrap;gap:8px;align-items:center}}
.chip{{font-size:13px;font-weight:700;background:var(--accent-soft);color:var(--accent);border-radius:999px;padding:2px 10px}}
.day{{font-size:13px;color:var(--ink2)}}
h3{{margin:0;font-size:17px;font-weight:700;line-height:1.6}}
dl{{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:6px 0 0;font-size:15px}}
dt{{color:var(--ink2);font-weight:600}}
dd{{margin:0;color:var(--ink)}}
@media (max-width:560px){{dl{{grid-template-columns:1fr}}dt{{margin-top:6px}}}}
footer{{font-size:14px;color:var(--ink2)}}
</style>
<body>
<div class="wrap">
  <a class="back" href="mokha-benchmark.html">← العودة إلى لوحة المقارنة</a>
  <h1>خطة 30 يومًا لحسابات مركز المخا</h1>
  <p class="lead">من 17 نوفمبر إلى 16 ديسمبر 2026. كل مهمة لها سبب من المقارنة، ومؤشر تعرفون به أنها نجحت. افتحوا كل أسبوع على حدة.</p>
  <div class="howto"><b>كيف تستخدمونها:</b> كل أسبوع له مهامه. ابدأوا بالأسبوع الأول، وفي نهاية كل أسبوع راجعوا المؤشرات ثم انتقلوا إلى الذي يليه.</div>
  {"".join(cards)}
  <footer>المصدر: ملف «مقارنة_معيارية_مركز_المخا.xlsx» في ورقة «خطة 30 يومًا».</footer>
</div>
</body>
</html>
'''
open(os.path.join(HERE, "mokha-plan.html"), "w", encoding="utf8").write(page)
print("plan page tasks:", len(plan))

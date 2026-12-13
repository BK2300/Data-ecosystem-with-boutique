"""Put the English texts (site/i18n/en.txt) and the pattern rules into the page (site/template.html).
Run it after changing en.txt. Every Danish text in en.txt must exist in the page or in the collected texts
(site/i18n/harvest-da.json, made by scripts/i18n_harvest.py).

usage: python scripts/i18n_apply.py"""
import json
import pathlib
import re

APP = pathlib.Path(__file__).resolve().parents[1]
p = APP / "site/template.html"
t = p.read_text(encoding="utf-8")
norm = lambda s: re.sub(r"\s+", " ", s).strip()

# texts the page shows (collected) plus every quoted text in the page source, for the "starts with" keys
cand = {norm(r["t"]) for r in json.load(open(APP / "site/i18n/harvest-da.json", encoding="utf-8"))}
for m in re.finditer(r"'([^'\\\n]{3,})'|`([^`]{3,})`|>([^<>{}`$]{3,})<|\"([^\"\n]{3,})\"", t):
    x = m.group(1) or m.group(2) or m.group(3) or m.group(4)
    for part in re.split(r"<[^>]*>|\$\{[^}]*\}", x):
        part = norm(part)
        if part:
            cand.add(part)
cand = sorted(cand)

EN, miss, dup = {}, [], []
nocheck = False
for n, line in enumerate((APP / "site/i18n/en.txt").read_text(encoding="utf-8").splitlines(), 1):
    if line.startswith("#"):
        nocheck = "(not in the page)" in line or (nocheck and not line.startswith("# ----------"))
        continue
    if not line.strip():
        continue
    da, en = line.split(" ==> ")
    da, en = norm(da), en.strip()
    if da.endswith("…"):
        pre = da[:-1]
        hits = [c for c in cand if c.startswith(pre)]
        full = {c.rstrip() for c in hits}
        if len(full) != 1:
            # several pieces of source text can start the same; take the longest (the full sentence)
            hits = sorted(full, key=len)
            if not hits:
                miss.append((n, da)); continue
        da = sorted({c for c in hits}, key=len)[-1]
    elif da not in cand and da not in t and not nocheck:
        miss.append((n, da))
    if da in EN and EN[da] != en:
        dup.append((n, da))
    EN[da] = en
for x in miss:
    print("NOT FOUND", x)
for x in dup:
    print("TWICE", x)

ENR = r"""
const T=s=>{const r=tr(s);return r==null?s:r},K=p=>p.replace(/\./g,',');
const HRS=s=>s.replace(/mandag-fredag/gi,'Monday-Friday').replace(/lørdag/gi,'Saturday').replace(/søndag/gi,'Sunday').replace(/ og /g,' and ');
const ENR=[
 [/^\/ (.+)$/,(m,a)=>'/ '+T(a)],
 [/^([\d.]+) kr\.$/,(m,p)=>K(p)+' kr.'],
 [/^(\d+) x (.+): ([\d.]+) kr\.$/,(m,n,a,p)=>n+' x '+T(a)+': '+K(p)+' kr.'],
 [/^(\d+) x (.+)$/,(m,n,a)=>n+' x '+T(a)],
 [/^(.+), med sørgebånd, ([\d.]+) kr\.$/,(m,a,p)=>T(a)+', with funeral ribbon, '+K(p)+' kr.'],
 [/^(.+), ([\d.]+) kr\.$/,(m,a,p)=>T(a)+', '+K(p)+' kr.'],
 [/^Bånd: "(.*)"(?:, fra (.*))?$/,(m,b,c)=>'Ribbon: "'+b+'"'+(c!=null?', from '+c:'')],
 [/^(.+?), (Bånd: ".*)$/,(m,a,b)=>T(a)+', '+T(b)],
 [/^(.+), (\d+) stk\.$/,(m,a,n)=>T(a)+', '+n+(n=='1'?' pc.':' pcs.')],
 [/^(Hyggevin|Festvin|Luksusvin|Håndskrevet kort|Sidste hilsen-kort), (.+)$/,(m,a,b)=>T(a)+', '+T(cap(b)).toLowerCase()],
 [/^([\d.]+) kr\. pr\. flaske$/,(m,p)=>K(p)+' kr. per bottle'],
 [/^([\d.]+) kr\. pr\. stk\.$/,(m,p)=>K(p)+' kr. each'],
 [/^fra ([\d.]+) kr\.$/,(m,p)=>'from '+K(p)+' kr.'],
 [/^([\d.]+) kr\. i zone (\d): (.+)$/,(m,p,z,a)=>K(p)+' kr. in zone '+z+': '+a.replace(' og resten af København og ',' and the rest of Copenhagen and ').replace(' og ',' and ').replace('uden for København','outside Copenhagen')],
 [/^(\d+) buketter$/,(m,n)=>n+' bouquets'],
 [/^1 buket$/,()=>'1 bouquet'],
 [/^(\d+) buketter og dekorationer$/,(m,n)=>n+' bouquets and arrangements'],
 [/^Uge (\d+)$/,(m,n)=>'Week '+n],
 [/^Kurv, (\d+) varer?$/,(m,n)=>'Basket, '+n+(n=='1'?' item':' items')],
 [/^Prisniveau (\d) af (\d)$/,(m,n,o)=>'Price level '+n+' of '+o],
 [/^Se billede (\d+)$/,(m,n)=>'View picture '+n],
 [/^Der mangler (\d+) oplysning(?:er)?\. Vi har markeret (?:den|dem) med rødt\.$/,(m,n)=>n=='1'?'1 detail is missing. We have marked it in red.':n+' details are missing. We have marked them in red.'],
 [/^Vi kender ikke postnummeret (\d+)\. Tjek, at det er rigtigt\.$/,(m,n)=>'We don\'t recognise the postcode '+n+'. Please check that it is correct.'],
 [/^Modtagerens mobil: (.*)$/,(m,a)=>'Recipient\'s mobile: '+(a=='ukendt'?'unknown':a)],
 [/^Afdøde: (.*)$/,(m,a)=>'Deceased: '+a],
 [/^Kort: (.*?)( \(med dit navn\))?$/,(m,a,b)=>'Card: '+a+(b?' (with your name)':'')],
 [/^Tak, (.+)!$/,(m,a)=>'Thank you, '+a+'!'],
 [/^Til ([A-ZÆØÅ0-9].*)$/,(m,a)=>'To '+a],
 [/^Levering, zone (\d)$/,(m,n)=>'Delivery, zone '+n],
 [/^Vi ringer til jer på (.+) snarest og taler om jeres bryllup den (.+? \d{4})\.( Vi sender en sms, før vi ringer\.)?$/,(m,a,d,s)=>'We will call you on '+a+' soon to talk about your wedding on '+T(d)+'.'+(s?' We will send you a text before we call.':'')],
 [/^(.+), kan ikke vælges$/,(m,a)=>T(a)+', not available'],
 [/^(.+), fuldt booket$/,(m,a)=>T(a)+', fully booked'],
 [/^(.+), kl\. (\d+-\d+)$/,(m,a,b)=>T(a)+', '+b],
 [/^(.+), kl\. (\d+[:.]\d+)$/,(m,a,b)=>T(a)+', at '+b],
 [/^(.+) mellem kl\. (\d+) og (\d+)\.$/,(m,a,b,c)=>T(a)+' between '+b+':00 and '+c+':00.'],
 [/^(.+), i god tid før bisættelsen kl\. (.+)\.$/,(m,a,b)=>T(a)+', in good time before the funeral at '+b+'.'],
 [/^(.+) i butikken på Holmbladsgade 11\. Vi har åbent (.+)\.$/,(m,a,b)=>T(a)+' in the shop at Holmbladsgade 11. We are open '+HRS(b)+'.'],
 [/^Buket (\d+) af (\d+): (.+)$/,(m,n,o,a)=>'Bouquet '+n+' of '+o+': '+T(a)],
 [/^Buket (\d+) af (\d+) \((BH-\d+)\)$/,(m,n,o,a)=>'Bouquet '+n+' of '+o+' ('+a+')'],
 [/^Buket (\d+): (.+)$/,(m,n,a)=>'Bouquet '+n+': '+T(a)],
 [/^(Modtager|Kirkens adresse|Leveringsdag og tidsrum|Dagen for bisættelsen) til buket (\d+)$/,(m,a,n)=>T(a)+' for bouquet '+n],
 [/^Kort til buket (\d+)$/,(m,n)=>'Card for bouquet '+n],
 [/^kl\. (\d+-\d+)$/,(m,a)=>a],
 [/^kl\. (\d+[:.]\d+)$/,(m,a)=>'at '+a],
];"""

ENJS = json.dumps(EN, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
if "/*EN<*/" in t:
    t = re.sub(r"/\*EN<\*/.*?/\*>EN\*/", lambda m: "/*EN<*/" + ENJS + "/*>EN*/", t, flags=re.S)
    t = re.sub(r"/\*ENR<\*/.*?/\*>ENR\*/", lambda m: "/*ENR<*/" + ENR + "/*>ENR*/", t, flags=re.S)
else:
    assert t.count("const EN={/*__EN__*/};") == 1 and t.count("const ENR=[/*__ENR__*/];") == 1
    t = t.replace("const EN={/*__EN__*/};", "const EN=/*EN<*/" + ENJS + "/*>EN*/;")
    t = t.replace("const ENR=[/*__ENR__*/];", "/*ENR<*/" + ENR + "/*>ENR*/")
# the date test must not keep state between calls
t = t.replace("if(DATE_RE.test(k)){DATE_RE.lastIndex=0;const d=enDates(k);", "if(DATE_T.test(k)){const d=enDates(k);")
t = t.replace(" DATE_RE.lastIndex=0;return null;\n}", " return null;\n}")
if "const DATE_T=" not in t:
    t = t.replace("const enDates=s=>", "const DATE_T=new RegExp(DATE_RE.source,'i');\nconst enDates=s=>", 1)
p.write_text(t, encoding="utf-8")
print(len(EN), "texts,", len(miss), "not found")

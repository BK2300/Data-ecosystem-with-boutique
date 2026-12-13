
/* live site (true) or preview file (false); build_web.py sets it */
const SERVER=true;
const IMGD={};
/* images ship as base64 inside this one file; turn them into short blob: urls once, fall back to data: urls if a viewer blocks blobs */
const IMG={},REV={};
for(const k in IMGD){let u;try{const b=atob(IMGD[k]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);u=URL.createObjectURL(new Blob([a],{type:'image/jpeg'}))}catch(e){u='data:image/jpeg;base64,'+IMGD[k]}IMG[k]=u;REV[u]=k}
document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName=='IMG'&&REV[t.src]){const k=REV[t.src];IMG[k]='data:image/jpeg;base64,'+IMGD[k];t.src=IMG[k]}},true);
Object.assign(IMG,{"br-vinter-2":"/img/br-vinter-2.jpg?v=4f10890d","br-vinter":"/img/br-vinter.jpg?v=c6aed97c","bryllup-brud":"/img/bryllup-brud.jpg?v=95c31d28","bryllup-gardin":"/img/bryllup-gardin.jpg?v=98b7371a","bryllup-stol":"/img/bryllup-stol.jpg?v=ec7ecd0e","buket-bordeaux-2":"/img/buket-bordeaux-2.jpg?v=9162786a","buket-bordeaux":"/img/buket-bordeaux.jpg?v=bdf345b3","butik":"/img/butik.jpg?v=54f75f61","dekoration":"/img/dekoration.jpg?v=e520c119","fd-lilla-2":"/img/fd-lilla-2.jpg?v=5cb213d8","fd-lilla":"/img/fd-lilla.jpg?v=c81b910f","fd-orkide-2":"/img/fd-orkide-2.jpg?v=caa576c2","fd-orkide":"/img/fd-orkide.jpg?v=4cba0e3e","fd-rosa-2":"/img/fd-rosa-2.jpg?v=620da086","fd-rosa":"/img/fd-rosa.jpg?v=29e76d6f","flag-buket":"/img/flag-buket.jpg?v=bf1573da","grav-gran":"/img/grav-gran.jpg?v=832270d6","hjerte-hvidt":"/img/hjerte-hvidt.jpg?v=e1febab6","hjerte-mos":"/img/hjerte-mos.jpg?v=4bb69b55","hjerte-rod":"/img/hjerte-rod.jpg?v=02eeb582","hvid-roser-2":"/img/hvid-roser-2.jpg?v=d1673bc4","hvid-roser":"/img/hvid-roser.jpg?v=a8f680f8","hvid-tulipan-2":"/img/hvid-tulipan-2.jpg?v=4c33e055","hvid-tulipan":"/img/hvid-tulipan.jpg?v=028e511f","kaskade-2":"/img/kaskade-2.jpg?v=35a550d9","kaskade":"/img/kaskade.jpg?v=ff5c24d5","kort-foto":"/img/kort-foto.jpg?v=f3d28c20","kort-sidste":"/img/kort-sidste.jpg?v=f2eb0c07","orange-sol-2":"/img/orange-sol-2.jpg?v=0f2059fc","orange-sol":"/img/orange-sol.jpg?v=063f4686","pastel-2":"/img/pastel-2.jpg?v=b5483f36","pastel":"/img/pastel.jpg?v=e0d92bae","rod-anemone-2":"/img/rod-anemone-2.jpg?v=775f3e1e","rod-anemone":"/img/rod-anemone.jpg?v=c6786498","sol-himmel":"/img/sol-himmel.jpg?v=864b2419","vin-fest":"/img/vin-fest.jpg?v=5a5518a4","vin-hygge":"/img/vin-hygge.jpg?v=f04e2f72","vin-luksus":"/img/vin-luksus.jpg?v=12944e39"});
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const kr=n=>n.toLocaleString('da-DK')+' kr.';
const ARW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* what each photo shows (also used as alt text) */
const ALT={
 'buket-bordeaux':'Buket med bordeauxfarvede georginer, hvide lisianthus og blå mandstro i en hånd',
 'buket-bordeaux-2':'Nærbillede af georginer, lisianthus og blå mandstro med et cremefarvet silkebånd',
 'hvid-roser':'Brud med en buket af hvide roser, brudeslør og eukalyptus',
 'hvid-roser-2':'Buket af hvide roser og eukalyptus med et hvidt satinbånd',
 'bryllup-brud':'Brud med en rund buket af røde og cremefarvede roser og blondebånd',
 'bryllup-stol':'Rund buket af røde og cremefarvede roser på en lænestol, med blondebånd',
 'bryllup-gardin':'Rund buket af røde og cremefarvede roser med stort blondebånd foran et gardin',
 'dekoration':'Høj buket med pink roser, hvide liljer og løvemund',
 'flag-buket':'Buket med kobberfarvede roser, mørkerøde nelliker, orkidé, gran og små Dannebrogsflag i en glasvase',
 'kaskade':'Brudebuket med dybrøde roser og brudeslør, bundet med et lyserødt satinbånd',
 'kaskade-2':'Den lange kaskade af brudeslør og grønt under de røde roser',
 'hjerte-mos':'Hjerte af grøn mos med mørkerøde roser, hvide kalla og brudeslør på en gravsten',
 'kort-foto':'Hånd der holder et kort med teksten Du er guld værd',
 'kort-sidste':'Hånd der holder et kort med teksten En sidste hilsen',
 'vin-hygge':'Tre flasker vin: rød, mousserende og rosé',
 'vin-fest':'Fem flasker vin: rød, hvid, mousserende, rosé og pinot noir',
 'vin-luksus':'Seks flasker vin, blandt andet bordeaux, riesling, crémant og rosé',
 'fd-rosa':'Buket med lyserøde roser, bordeaux krysantemum og røde nelliker i rosa papir, holdt i en hånd',
 'fd-rosa-2':'Nærbillede af lyserøde roser, røde nelliker og bordeaux krysantemum',
 'fd-orkide':'Buket med rosa orkidéer, lilla roser, røde nelliker og grankogler i en glasvase',
 'fd-orkide-2':'Nærbillede af rosa orkidéer, lilla roser og røde nelliker',
 'fd-lilla':'Buket med cremefarvede og lilla roser, vibeæg og bregne i en glasvase',
 'fd-lilla-2':'Nærbillede af ternede vibeæg, julerose og en cremefarvet rose',
 'br-vinter':'Brudebuket med hvide amaryllis, bordeaux krysantemum, ferskenfarvede nelliker og fyr',
 'br-vinter-2':'Nærbillede af hvid amaryllis, bordeaux krysantemum og orange bær',
 'hjerte-hvidt':'Hjerte af hvide og cremefarvede roser med fint grønt',
 'rod-anemone':'Buket med røde roser, lilla anemoner og bordeaux krysantemum i en hvid vase med grønne blade',
 'rod-anemone-2':'Nærbillede af bordeaux krysantemum, lilla anemone og røde roser',
 'orange-sol':'Buket med orange og ferskenfarvede roser, gyldenris og blå mandstro i en gul vase',
 'orange-sol-2':'Nærbillede af orange og ferskenfarvede roser med gyldenris og mandstro',
 'hvid-tulipan':'Buket med hvide roser, tulipaner og løvemund i en blå og hvid vase',
 'hvid-tulipan-2':'Nærbillede af hvide roser, buketroser og fyldte tulipaner',
 'pastel':'Buket med lyserøde, lilla og ferskenfarvede roser og levkøj i en lyseblå vase',
 'sol-himmel':'Buket med gule roser, hvide liljer, blå ridderspore og lilla asters i en glasvase',
 'hjerte-rod':'Åbent hjerte af røde og hvide roser, røde nelliker og fint grønt',
 'pastel-2':'Nærbillede af lilla levkøj, alstroemeria og roser i pastelfarver',
 'butik':'Blomsterhuset udefra: hjørnebutik med grøn markise med telefonnummeret og blomster og planter på fortovet',
 'grav-gran':'Liggende gravdekoration af gran med røde roser, grankogler og tørrede strå på sort granit'
};
/* shop facts, used in footer, FAQ, product page and checkout */
const SHOP={tel:'32 54 30 64',href:'tel:+4532543064',hours:[['Mandag-fredag','9:30-18:30'],['Lørdag','10:00-18:00'],['Søndag','10:00-17:00']]};
/* delivery price by postcode. Zone 1: Amager (2300, 2770) and Christianshavn/Holmen (1400-1448).
   Zone 2: Dragør (2791) and the rest of København and Frederiksberg (1000-2500, 2700, 2720). Zone 3: everything else. */
const ZONES={1:{p:50,n:'Amager og Christianshavn'},2:{p:75,n:'Dragør og resten af København'},3:{p:105,n:'uden for København'}};
/* Danish postcodes (PostNord list). 1000-1999 are the many small codes in central Copenhagen */
const PNR={};'2000:Frederiksberg;2100:København Ø;2150:Nordhavn;2200:København N;2300:København S;2400:København NV;2450:København SV;2500:Valby;2600:Glostrup;2605:Brøndby;2610:Rødovre;2620:Albertslund;2625:Vallensbæk;2630:Taastrup;2635:Ishøj;2640:Hedehusene;2650:Hvidovre;2660:Brøndby Strand;2665:Vallensbæk Strand;2670:Greve;2680:Solrød Strand;2690:Karlslunde;2700:Brønshøj;2720:Vanløse;2730:Herlev;2740:Skovlunde;2750:Ballerup;2760:Måløv;2765:Smørum;2770:Kastrup;2791:Dragør;2800:Kongens Lyngby;2820:Gentofte;2830:Virum;2840:Holte;2850:Nærum;2860:Søborg;2870:Dyssegård;2880:Bagsværd;2900:Hellerup;2920:Charlottenlund;2930:Klampenborg;2942:Skodsborg;2950:Vedbæk;2960:Rungsted Kyst;2970:Hørsholm;2980:Kokkedal;2990:Nivå;3000:Helsingør;3050:Humlebæk;3060:Espergærde;3070:Snekkersten;3080:Tikøb;3100:Hornbæk;3120:Dronningmølle;3140:Ålsgårde;3150:Hellebæk;3200:Helsinge;3210:Vejby;3220:Tisvildeleje;3230:Græsted;3250:Gilleleje;3300:Frederiksværk;3310:Ølsted;3320:Skævinge;3330:Gørløse;3360:Liseleje;3370:Melby;3390:Hundested;3400:Hillerød;3450:Allerød;3460:Birkerød;3480:Fredensborg;3490:Kvistgård;3500:Værløse;3520:Farum;3540:Lynge;3550:Slangerup;3600:Frederikssund;3630:Jægerspris;3650:Ølstykke;3660:Stenløse;3670:Veksø Sjælland;3700:Rønne;3720:Aakirkeby;3730:Nexø;3740:Svaneke;3751:Østermarie;3760:Gudhjem;3770:Allinge;3782:Klemensker;3790:Hasle;4000:Roskilde;4030:Tune;4040:Jyllinge;4050:Skibby;4060:Kirke Såby;4070:Kirke Hyllinge;4100:Ringsted;4130:Viby Sjælland;4140:Borup;4160:Herlufmagle;4171:Glumsø;4173:Fjenneslev;4174:Jystrup Midtsj;4180:Sorø;4190:Munke Bjergby;4200:Slagelse;4220:Korsør;4230:Skælskør;4241:Vemmelev;4242:Boeslunde;4243:Rude;4244:Agersø;4245:Omø;4250:Fuglebjerg;4261:Dalmose;4262:Sandved;4270:Høng;4281:Gørlev;4291:Ruds Vedby;4293:Dianalund;4295:Stenlille;4296:Nyrup;4300:Holbæk;4305:Orø;4320:Lejre;4330:Hvalsø;4340:Tølløse;4350:Ugerløse;4360:Kirke Eskilstrup;4370:Store Merløse;4390:Vipperød;4400:Kalundborg;4420:Regstrup;4440:Mørkøv;4450:Jyderup;4460:Snertinge;4470:Svebølle;4480:Store Fuglede;4490:Jerslev Sjælland;4500:Nykøbing Sj;4520:Svinninge;4532:Gislinge;4534:Hørve;4540:Fårevejle;4550:Asnæs;4560:Vig;4571:Grevinge;4572:Nørre Asmindrup;4573:Højby;4581:Rørvig;4583:Sjællands Odde;4591:Føllenslev;4592:Sejerø;4593:Eskebjerg;4600:Køge;4621:Gadstrup;4622:Havdrup;4623:Lille Skensved;4632:Bjæverskov;4640:Faxe;4652:Hårlev;4653:Karise;4654:Faxe Ladeplads;4660:Store Heddinge;4671:Strøby;4672:Klippinge;4673:Rødvig Stevns;4681:Herfølge;4682:Tureby;4683:Rønnede;4684:Holmegaard;4690:Haslev;4700:Næstved;4720:Præstø;4733:Tappernøje;4735:Mern;4736:Karrebæksminde;4750:Lundby;4760:Vordingborg;4771:Kalvehave;4772:Langebæk;4773:Stensved;4780:Stege;4791:Borre;4792:Askeby;4793:Bogø By;4800:Nykøbing F;4840:Nørre Alslev;4850:Stubbekøbing;4862:Guldborg;4863:Eskilstrup;4871:Horbelev;4872:Idestrup;4873:Væggerløse;4874:Gedser;4880:Nysted;4891:Toreby L;4892:Kettinge;4894:Øster Ulslev;4895:Errindlev;4900:Nakskov;4912:Harpelunde;4913:Horslunde;4920:Søllested;4930:Maribo;4941:Bandholm;4942:Askø;4943:Torrig L;4944:Fejø;4945:Femø;4951:Nørreballe;4952:Stokkemarke;4953:Vesterborg;4960:Holeby;4970:Rødby;4983:Dannemare;4990:Sakskøbing;5000:Odense C;5200:Odense V;5210:Odense NV;5220:Odense SØ;5230:Odense M;5240:Odense NØ;5250:Odense SV;5260:Odense S;5270:Odense N;5290:Marslev;5300:Kerteminde;5320:Agedrup;5330:Munkebo;5350:Rynkeby;5370:Mesinge;5380:Dalby;5390:Martofte;5400:Bogense;5450:Otterup;5462:Morud;5463:Harndrup;5464:Brenderup Fyn;5466:Asperup;5471:Søndersø;5474:Veflinge;5485:Skamby;5491:Blommenslyst;5492:Vissenbjerg;5500:Middelfart;5540:Ullerslev;5550:Langeskov;5560:Aarup;5580:Nørre Aaby;5591:Gelsted;5592:Ejby;5600:Faaborg;5601:Lyø;5602:Avernakø;5603:Bjørnø;5610:Assens;5620:Glamsbjerg;5631:Ebberup;5642:Millinge;5672:Broby;5683:Haarby;5690:Tommerup;5700:Svendborg;5750:Ringe;5762:Vester Skerninge;5771:Stenstrup;5772:Kværndrup;5792:Årslev;5800:Nyborg;5853:Ørbæk;5854:Gislev;5856:Ryslinge;5863:Ferritslev Fyn;5871:Frørup;5874:Hesselager;5881:Skårup Fyn;5882:Vejstrup;5883:Oure;5884:Gudme;5892:Gudbjerg Sydfyn;5900:Rudkøbing;5932:Humble;5935:Bagenkop;5943:Strynø;5953:Tranekær;5960:Marstal;5965:Birkholm;5970:Ærøskøbing;5985:Søby Ærø;6000:Kolding;6040:Egtved;6051:Almind;6052:Viuf;6064:Jordrup;6070:Christiansfeld;6091:Bjert;6092:Sønder Stenderup;6093:Sjølund;6094:Hejls;6100:Haderslev;6200:Aabenraa;6210:Barsø;6230:Rødekro;6240:Løgumkloster;6261:Bredebro;6270:Tønder;6280:Højer;6300:Gråsten;6310:Broager;6320:Egernsund;6330:Padborg;6340:Kruså;6360:Tinglev;6372:Bylderup-Bov;6392:Bolderslev;6400:Sønderborg;6430:Nordborg;6440:Augustenborg;6470:Sydals;6500:Vojens;6510:Gram;6520:Toftlund;6534:Agerskov;6535:Branderup J;6541:Bevtoft;6560:Sommersted;6580:Vamdrup;6600:Vejen;6621:Gesten;6622:Bække;6623:Vorbasse;6630:Rødding;6640:Lunderskov;6650:Brørup;6660:Lintrup;6670:Holsted;6682:Hovborg;6683:Føvling;6690:Gørding;6700:Esbjerg;6705:Esbjerg Ø;6710:Esbjerg V;6715:Esbjerg N;6720:Fanø;6731:Tjæreborg;6740:Bramming;6752:Glejbjerg;6753:Agerbæk;6760:Ribe;6771:Gredstedbro;6780:Skærbæk;6792:Rømø;6800:Varde;6818:Årre;6823:Ansager;6830:Nørre Nebel;6840:Oksbøl;6851:Janderup Vestj;6852:Billum;6853:Vejers Strand;6854:Henne;6855:Outrup;6857:Blåvand;6862:Tistrup;6870:Ølgod;6880:Tarm;6893:Hemmet;6900:Skjern;6920:Videbæk;6933:Kibæk;6940:Lem St;6950:Ringkøbing;6960:Hvide Sande;6971:Spjald;6973:Ørnhøj;6980:Tim;6990:Ulfborg;7000:Fredericia;7007:Fredericia;7080:Børkop;7100:Vejle;7120:Vejle Øst;7130:Juelsminde;7140:Stouby;7150:Barrit;7160:Tørring;7171:Uldum;7173:Vonge;7182:Bredsten;7183:Randbøl;7184:Vandel;7190:Billund;7200:Grindsted;7250:Hejnsvig;7260:Sønder Omme;7270:Stakroge;7280:Sønder Felding;7300:Jelling;7321:Gadbjerg;7323:Give;7330:Brande;7361:Ejstrupholm;7362:Hampen;7400:Herning;7430:Ikast;7441:Bording;7442:Engesvang;7451:Sunds;7470:Karup J;7480:Vildbjerg;7490:Aulum;7500:Holstebro;7540:Haderup;7550:Sørvad;7560:Hjerm;7570:Vemb;7600:Struer;7620:Lemvig;7650:Bøvlingbjerg;7660:Bækmarksbro;7673:Harboøre;7680:Thyborøn;7700:Thisted;7730:Hanstholm;7741:Frøstrup;7742:Vesløs;7752:Snedsted;7755:Bedsted Thy;7760:Hurup Thy;7770:Vestervig;7790:Thyholm;7800:Skive;7830:Vinderup;7840:Højslev;7850:Stoholm Jyll;7860:Spøttrup;7870:Roslev;7884:Fur;7900:Nykøbing M;7950:Erslev;7960:Karby;7970:Redsted M;7980:Vils;7990:Øster Assels;8000:Aarhus C;8200:Aarhus N;8210:Aarhus V;8220:Brabrand;8230:Åbyhøj;8240:Risskov;8245:Risskov Ø;8250:Egå;8260:Viby J;8270:Højbjerg;8300:Odder;8305:Samsø;8310:Tranbjerg J;8320:Mårslet;8330:Beder;8340:Malling;8350:Hundslund;8355:Solbjerg;8361:Hasselager;8362:Hørning;8370:Hadsten;8380:Trige;8381:Tilst;8382:Hinnerup;8400:Ebeltoft;8410:Rønde;8420:Knebel;8444:Balle;8450:Hammel;8462:Harlev J;8464:Galten;8471:Sabro;8472:Sporup;8500:Grenaa;8520:Lystrup;8530:Hjortshøj;8541:Skødstrup;8543:Hornslet;8544:Mørke;8550:Ryomgård;8560:Kolind;8570:Trustrup;8581:Nimtofte;8585:Glesborg;8586:Ørum Djurs;8592:Anholt;8600:Silkeborg;8620:Kjellerup;8632:Lemming;8641:Sorring;8643:Ans By;8653:Them;8654:Bryrup;8660:Skanderborg;8670:Låsby;8680:Ry;8700:Horsens;8721:Daugård;8722:Hedensted;8723:Løsning;8732:Hovedgård;8740:Brædstrup;8751:Gedved;8752:Østbirk;8762:Flemming;8763:Rask Mølle;8765:Klovborg;8766:Nørre Snede;8781:Stenderup;8783:Hornsyld;8789:Endelave;8799:Tunø;8800:Viborg;8830:Tjele;8831:Løgstrup;8832:Skals;8840:Rødkærsbro;8850:Bjerringbro;8860:Ulstrup;8870:Langå;8881:Thorsø;8882:Fårvang;8883:Gjern;8900:Randers C;8920:Randers NV;8930:Randers NØ;8940:Randers SV;8950:Ørsted;8960:Randers SØ;8961:Allingåbro;8963:Auning;8970:Havndal;8981:Spentrup;8983:Gjerlev J;8990:Fårup;9000:Aalborg;9200:Aalborg SV;9210:Aalborg SØ;9220:Aalborg Øst;9230:Svenstrup J;9240:Nibe;9260:Gistrup;9270:Klarup;9280:Storvorde;9293:Kongerslev;9300:Sæby;9310:Vodskov;9320:Hjallerup;9330:Dronninglund;9340:Asaa;9352:Dybvad;9362:Gandrup;9370:Hals;9380:Vestbjerg;9381:Sulsted;9382:Tylstrup;9400:Nørresundby;9430:Vadum;9440:Aabybro;9460:Brovst;9480:Løkken;9490:Pandrup;9492:Blokhus;9493:Saltum;9500:Hobro;9510:Arden;9520:Skørping;9530:Støvring;9541:Suldrup;9550:Mariager;9560:Hadsund;9574:Bælum;9575:Terndrup;9600:Aars;9610:Nørager;9620:Aalestrup;9631:Gedsted;9632:Møldrup;9640:Farsø;9670:Løgstør;9681:Ranum;9690:Fjerritslev;9700:Brønderslev;9740:Jerslev J;9750:Østervrå;9760:Vrå;9800:Hjørring;9830:Tårs;9850:Hirtshals;9870:Sindal;9881:Bindslev;9900:Frederikshavn;9940:Læsø;9970:Strandby;9981:Jerup;9982:Ålbæk;9990:Skagen'.split(';').forEach(s=>{const i=s.indexOf(':');PNR[s.slice(0,i)]=s.slice(i+1)});
function city(pc){pc=String(pc||'').trim();if(!/^\d{4}$/.test(pc))return '';const n=+pc;return n>=1000&&n<1500?'København K':n>=1500&&n<1800?'København V':n>=1800&&n<2000?'Frederiksberg C':PNR[n]||''}
function zone(pc){
 pc=String(pc||'').trim();if(!/^\d{4}$/.test(pc)||!city(pc))return null;const n=+pc;
 const z=(n==2300||n==2770||(n>=1400&&n<=1448))?1:(n==2791||(n>=1000&&n<=2500)||n==2700||n==2720)?2:3;
 return {z,...ZONES[z]};
}
const TEL=`<a class="tel-l" href="${SHOP.href}">${SHOP.tel}</a>`;
const HTXT='mandag-fredag 9:30-18:30, lørdag 10:00-18:00 og søndag 10:00-17:00';
const CHEV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
/* drafts: the shop should check every answer */
const FAQ=[
 ['Hvornår kan I levere?','Tidligst dagen efter, du har bestilt. Du vælger selv tidsrummet: <span class="nb">10-12</span>, <span class="nb">12-15</span> eller <span class="nb">15-18</span>.'],
 ['Kan jeg få leveret blomster samme dag?','Ikke når du bestiller her på siden, for vi binder buketten frisk til dagen. Har du travlt, så ring til os på '+TEL+'.'],
 ['Hvad koster det at få leveret blomster?','Det afhænger af, hvor buketten skal hen. Når du har skrevet postnummeret i kassen, ser du prisen for levering og den samlede pris, før du betaler.'],
 ['Følger vasen med?','Nej. Vaserne på billederne er kun med for at vise buketten, og de følger ikke med. Buketten bliver leveret uden vase. Det står også ved de buketter, der er fotograferet i en vase.'],
 ['Hvordan betaler jeg?','Med MobilePay. Når du trykker på Betal, åbner MobilePay, og du godkender betalingen i appen. Du skal ikke oprette en konto hos os. Er I en virksomhed og vil have en faktura, så ring til os.'],
 ['Kan jeg hente buketten i butikken?','Ja. Vælg Afhentning i kassen og den dag, du vil hente den. Du finder os på Holmbladsgade 11, 2300 København S. Vi har åbent '+HTXT+'.'],
 ['Kan jeg skrive et kort til buketten?','Ja. I kassen kan du skrive en hilsen på op til 200 tegn. Du vælger selv, om dit navn skal stå på kortet. Vil du have hilsenen skrevet i hånden, så vælg et håndskrevet kort under <a href="#/gaver">Gaver og kort</a>.'],
 ['Kan jeg give vin med buketten?','Ja. Under <a href="#/gaver">Gaver og kort</a> vælger du mellem tre prisniveauer og derefter rød, hvid, bobler eller rosé. Vinen bliver leveret sammen med buketten. Vi sælger kun vin til personer over 18 år.'],
 ['Hvad sker der, hvis modtageren ikke er hjemme?','Vi ringer altid på først. Når du bestiller, vælger du, om vi skal stille buketten forsvarligt ved døren eller tage den med tilbage til butikken, hvor den kan hentes.'],
 ['Hvorfor skal I bruge modtagerens telefonnummer?','Så vi kan ringe, hvis vi ikke kan finde adressen eller modtageren. Vi bruger kun nummeret til leveringen.'],
 ['Kan jeg bestille blomster til en begravelse?','Ja. Under <a href="#/baare">Bårebuketter</a> finder du bårebuketter, hjerter og gravdekorationer. Vi kan levere til kirken, kapellet eller hjemmet. Ring gerne, hvis du vil have hjælp til at vælge.'],
 ['Hvordan holder blomsterne sig længst?','Skær stilkene skråt over, giv dem rent vand hver anden dag, og stil buketten køligt og væk fra direkte sol og frugt.']
];
const faqList=n=>FAQ.slice(0,n||FAQ.length).map(([q,a])=>`<details><summary>${q}${CHEV}</summary><p>${a}</p></details>`).join('');
const SZ=[{k:'S',n:'Lille',d:0},{k:'M',n:'Mellem',d:100,rec:1},{k:'L',n:'Stor',d:200}];
const CATS={
 buketter:{n:'Buketter',no:'/01',t:'Friske buketter, bundet i hånden',d:'Til fødselsdag, tak og kærlighed.'},
 bryllup:{n:'Bryllup',no:'/02',t:'Blomster til jeres dag',d:'Brudebuketter og buketter til brudepigerne.'},
 baare:{n:'Bårebuketter',no:'/03',u:'buketter og dekorationer',t:'Blomster til det sidste farvel',d:'Bårebuketter, hjerter og gravdekorationer, bundet med omtanke.'}
};
const TILE={buketter:'buket-bordeaux-2',bryllup:'bryllup-brud',baare:'grav-gran'};
/* s = short text for the product lists, d = longer text, fl/co/oc/sc = flowers, colours, occasion, scent.
   Written from what the photos show. The shop should correct them to what it really ties. */
const P=[
 {id:1,c:'buketter',n:'Bordeaux og blå',p:349,tag:'Månedens buket',im:['buket-bordeaux','buket-bordeaux-2'],
  s:'Mørke georginer, hvide lisianthus og blå mandstro.',
  d:'Dybe bordeauxfarver mod hvidt og blåt. De mørke georginer giver buketten tyngde, de hvide lisianthus gør den blød, og den blå mandstro giver et køligt, næsten skovagtigt udtryk. Bundet i hånden med eukalyptus og et blødt silkebånd.',
  fl:'Georginer, lisianthus, blå mandstro, lyseblå småblomster og eukalyptus',co:'Bordeaux, hvid og blå',oc:'Fødselsdag, tak og god bedring',sc:'Frisk og grøn fra eukalyptus'},
 {id:14,c:'buketter',n:'Rosa fest',p:399,im:['fd-rosa','fd-rosa-2'],
  s:'Lyserøde roser, bordeaux krysantemum og røde nelliker i rosa papir.',
  d:'En festlig og fyldig buket i rosa og bordeaux. Lyserøde roser og alstroemeria møder store bordeaux krysantemum og dybrøde nelliker, og grene af fyr og eukalyptus gør den frisk. Pakket ind i blødt rosa papir, så den er klar til at blive givet.',
  fl:'Roser, krysantemum, nelliker, alstroemeria, skimmia, fyr og eukalyptus',co:'Rosa, bordeaux og grøn',oc:'Fødselsdag, tillykke og kærlighed',sc:'Let rosenduft og frisk fyr'},
 {id:15,c:'buketter',n:'Orkidé og kogler',p:449,vase:1,im:['fd-orkide','fd-orkide-2'],
  s:'Rosa orkidéer, lilla roser, røde nelliker og små grankogler.',
  d:'En varm og lidt eksotisk buket med rosa cymbidium-orkidéer, lilla roser og dybrøde nelliker. Små grankogler, røde skimmia og friske grene gør den hyggelig og vinterlig.',
  fl:'Cymbidium-orkidé, roser, nelliker, skimmia, grankogler og grønt',co:'Rosa, lilla og dybrød',oc:'Fødselsdag, tak og julehygge',sc:'Mild duft af roser og gran'},
 {id:16,c:'buketter',n:'Lilla og creme',p:429,vase:1,im:['fd-lilla','fd-lilla-2'],
  s:'Cremefarvede og lilla roser med vibeæg, julerose og bregne.',
  d:'En blød og romantisk buket i lilla og creme. Cremefarvede og lilla roser står sammen med ternede vibeæg og dybrøde juleroser, og bregne og sølvblade giver den et let og naturligt udtryk.',
  fl:'Roser, vibeæg, julerose, bregne, sølvblad og eukalyptus',co:'Lilla, creme og bordeaux',oc:'Fødselsdag, tak og til mor',sc:'Let rosenduft'},
 {id:19,c:'buketter',n:'Røde roser og anemoner',p:429,vase:1,im:['rod-anemone','rod-anemone-2'],
  s:'Røde roser, lilla anemoner og bordeaux krysantemum med eukalyptus.',
  d:'En dyb og romantisk buket. Klare røde roser står mod mørkt lilla anemoner og runde bordeaux krysantemum, og runde eukalyptusblade og friske kviste af thuja gør den let og grøn.',
  fl:'Roser, anemoner, krysantemum, eukalyptus og thuja',co:'Rød, lilla og bordeaux',oc:'Kærlighed, Valentinsdag og fødselsdag',sc:'Let rosenduft og frisk eukalyptus'},
 {id:20,c:'buketter',n:'Orange solskin',p:399,vase:1,im:['orange-sol','orange-sol-2'],
  s:'Orange og ferskenfarvede roser med gyldenris, blå mandstro og løvemund.',
  d:'En glad og farverig buket, der lyser op i stuen. Store orange og ferskenfarvede roser står sammen med gul gyldenris, blå mandstro og pink løvemund, og eukalyptus binder det hele sammen.',
  fl:'Roser, gyldenris, blå mandstro, løvemund og eukalyptus',co:'Orange, fersken, gul og pink',oc:'Fødselsdag, tillykke og tak',sc:'Let rosenduft'},
 {id:21,c:'buketter',n:'Hvide tulipaner og roser',p:449,vase:1,im:['hvid-tulipan','hvid-tulipan-2'],
  s:'Hvide roser, fyldte tulipaner og hvid løvemund. Rent og lyst.',
  d:'En lys og elegant buket i hvidt og grønt. Store og små hvide roser, fyldte hvide tulipaner og høj hvid løvemund får plads mellem friske eukalyptusblade. Den passer til næsten alle lejligheder.',
  fl:'Hvide roser, buketroser, fyldte tulipaner, løvemund og eukalyptus',co:'Hvid, creme og grøn',oc:'Tak, ny baby, konfirmation og forår',sc:'Let og frisk duft'},
 {id:22,c:'buketter',n:'Pastel',p:449,vase:1,im:['pastel','pastel-2'],
  s:'Lyserøde, lilla og ferskenfarvede roser med levkøj og alstroemeria.',
  d:'En blød og romantisk buket i pastelfarver. Roser i lyserød, lilla og fersken står sammen med duftende lilla levkøj, lyserød alstroemeria og lisianthus, og friske grønne blade giver ro.',
  fl:'Roser, levkøj, alstroemeria, lisianthus og eukalyptus',co:'Lyserød, lilla og fersken',oc:'Fødselsdag, Mors dag og ny baby',sc:'Levkøjen dufter sødt og krydret'},
 {id:23,c:'buketter',n:'Sol og himmel',p:399,vase:1,im:['sol-himmel'],
  s:'Gule roser, hvide liljer, blå ridderspore og lilla asters.',
  d:'En lys og glad buket, der minder om en sommerdag. Gule roser og store hvide liljer står mellem blå ridderspore og små lilla asters, og friskt grønt gør den let og luftig.',
  fl:'Roser, liljer, ridderspore, asters og grønt',co:'Gul, hvid, blå og lilla',oc:'Fødselsdag, tak og god bedring',sc:'Liljerne dufter kraftigt og sødt',note:'Liljer er giftige for katte.'},
 {id:10,c:'buketter',n:'Fødselsdagsbuket med flag',p:379,vase:1,im:['flag-buket'],
  s:'Roser i kobber og bordeaux med gran, bær og små Dannebrogsflag.',
  d:'En varm og festlig buket med kobberfarvede roser, mørkerøde nelliker og en rosa orkidé. Grå eukalyptus, gran, grankogler og røde bær gør den hyggelig og vinterlig, og de små Dannebrogsflag gør den klar til fødselsdagen.',
  fl:'Roser, nelliker, orkidé, røde bær, eukalyptus, gran og grankogler',co:'Kobber, bordeaux og grøn',oc:'Fødselsdag, jubilæum og julehygge',sc:'Frisk duft af gran og eukalyptus'},
 {id:2,c:'buketter',n:'Hvid morgen',p:299,im:['hvid-roser','hvid-roser-2'],
  s:'Hvide roser med brudeslør og eukalyptus.',
  d:'En ren og rolig buket af hvide roser. Brudeslør og friske eukalyptusblade gør den let og luftig, og et hvidt satinbånd samler den. Den passer lige så godt på et sofabord som i en hånd.',
  fl:'Hvide roser, brudeslør og eukalyptus',co:'Hvid og grøn',oc:'Tak, fødselsdag og nyt hjem',sc:'Let duft af roser og frisk eukalyptus'},
 {id:3,c:'buketter',n:'Kærlighedsbuket, rød og hvid',p:329,im:['bryllup-gardin','bryllup-stol'],
  s:'Røde og cremefarvede roser med brudeslør. Romantisk og klassisk.',
  d:'En romantisk kærlighedsbuket med røde og cremefarvede roser, omkranset af brudeslør og bundet med et bredt blondebånd. Til kæresten, konen eller hende, du holder af. Til Valentinsdag, jeres årsdag eller bare fordi.',
  fl:'Røde roser, cremefarvede roser og brudeslør',co:'Rød, creme og hvid',oc:'Kærlighed, Valentinsdag, årsdag og fødselsdag',sc:'Let rosenduft'},
 {id:4,c:'buketter',n:'Roser og liljer',p:399,im:['dekoration'],
  s:'Pink roser, hvide liljer og løvemund i en høj buket.',
  d:'En høj og fyldig buket med pink roser og hvide liljer, som står frem mod hvid løvemund og brudeslør. Nogle af liljerne er endnu knopper, så buketten ændrer sig fra dag til dag.',
  fl:'Pink roser, hvide liljer, løvemund, brudeslør og grønt',co:'Pink, hvid og grøn',oc:'Fødselsdag, jubilæum og store øjeblikke',sc:'Liljerne dufter kraftigt og sødt',note:'Liljer er giftige for katte.'},
 {id:5,c:'bryllup',n:'Brudebuket, rød og hvid',p:595,im:['bryllup-brud','bryllup-stol','bryllup-gardin'],
  s:'Rund brudebuket af røde og cremefarvede roser.',
  d:'En rund, klassisk brudebuket af røde og cremefarvede roser med brudeslør og blonde. Fortæl os om kjolen og jeres dag, så tilpasser vi størrelse, farver og bånd.',
  fl:'Røde roser, cremefarvede roser og brudeslør',co:'Rød, creme og hvid',oc:'Bryllup',sc:'Let rosenduft'},
 {id:11,c:'bryllup',n:'Kaskadebuket, røde roser',p:795,im:['kaskade','kaskade-2'],
  s:'Dybrøde roser, der løber ud i en lang kaskade af brudeslør.',
  d:'En stor og romantisk brudebuket. De dybrøde roser sidder tæt foroven og løber ud i en lang kaskade af brudeslør og fint grønt, som falder blødt ned langs kjolen. Bundet med et lyserødt satinbånd og et lille vedhæng med forbogstav.',
  fl:'Røde roser, brudeslør og fint grønt',co:'Dybrød, hvid og lyserød',oc:'Bryllup',sc:'Let rosenduft'},
 {id:17,c:'bryllup',n:'Brudebuket, vinterhvid',p:649,im:['br-vinter','br-vinter-2'],
  s:'Hvide amaryllis, bordeaux krysantemum, ferskenfarvede nelliker og fyr.',
  d:'En stor brudebuket til vinterbrylluppet. Hvide amaryllis lyser op mellem små bordeaux krysantemum, ferskenfarvede nelliker og orange bær, og grene af fyr, eukalyptus og voksblomst gør den luftig. Bundet med et dybrødt silkebånd.',
  fl:'Amaryllis, krysantemum, nelliker, voksblomst, orange bær, fyr og eukalyptus',co:'Hvid, bordeaux, fersken og grøn',oc:'Bryllup, især om vinteren',sc:'Frisk duft af fyr'},
 {id:9,c:'bryllup',n:'Brudebuket, bordeaux og blå',p:595,im:['buket-bordeaux-2','buket-bordeaux'],
  s:'Bordeaux georginer, hvide lisianthus og blå mandstro.',
  d:'En brudebuket til jer, der gerne vil have farve. Dybe bordeaux georginer og bløde hvide lisianthus møder kølig blå mandstro og lyseblå småblomster. Den er bundet løst med eukalyptus og et cremefarvet silkebånd og er smuk til et bryllup i efteråret eller vinteren.',
  fl:'Georginer, lisianthus, blå mandstro, lyseblå småblomster og eukalyptus',co:'Bordeaux, hvid og blå',oc:'Bryllup, gerne i efterår og vinter',sc:'Frisk og grøn fra eukalyptus'},
 {id:6,c:'bryllup',n:'Brudebuket, hvid',p:595,im:['hvid-roser-2','hvid-roser'],
  s:'Hvide roser med eukalyptus og et blankt satinbånd.',
  d:'En blød og naturlig brudebuket af hvide roser, brudeslør og eukalyptus. Spørg os, hvis du ønsker andre farver eller bånd.',
  fl:'Hvide roser, brudeslør og eukalyptus',co:'Hvid og grøn',oc:'Bryllup',sc:'Let duft af roser og frisk eukalyptus'},
 {id:7,c:'bryllup',n:'Brudepigebuket',p:295,im:['bryllup-stol'],
  s:'Mindre buket i samme stil som brudebuketten.',
  d:'En mindre rund buket af røde og cremefarvede roser med brudeslør og blonde. Den passer til brudebuketten og er let at holde i hånden hele dagen.',
  fl:'Røde roser, cremefarvede roser og brudeslør',co:'Rød, creme og hvid',oc:'Brudepiger og andre i bryllupsfølget',sc:'Let rosenduft'},
 {id:18,c:'baare',n:'Hjerte af hvide roser',p:895,im:['hjerte-hvidt'],go:'Se hjertet',
  s:'Et stort hjerte af hvide og cremefarvede roser med fint grønt.',
  d:'Et smukt og stille hjerte, tæt dækket af hvide og cremefarvede roser, hvide småblomster og voksblomst, med en kant af fint grønt. Hjertet kan stå ved kisten eller urnen og lægges på graven bagefter.',
  fl:'Hvide og cremefarvede roser, hvide småblomster, voksblomst og fint grønt',co:'Hvid, creme og grøn',oc:'Begravelse og bisættelse',sc:'Mild rosenduft'},
 {id:24,c:'baare',n:'Åbent hjerte, rød og hvid',p:695,im:['hjerte-rod'],go:'Se hjertet',
  s:'Et åbent hjerte af røde og hvide roser, nelliker og fint grønt.',
  d:'Et åbent hjerte i rødt og hvidt. Dybrøde roser og røde nelliker veksler med hvide roser, lisianthus og ammi, og fint grønt og små lyserøde blomster gør det let. Forneden løber blomsterne ud i en lille hale. Hjertet kan stå ved kisten eller urnen og lægges på graven bagefter.',
  fl:'Røde roser, hvide roser, nelliker, lisianthus, ammi, voksblomst og grønt',co:'Rød, hvid og grøn',oc:'Begravelse og bisættelse',sc:'Mild rosenduft'},
 {id:12,c:'baare',n:'Hjerte af mos',p:695,im:['hjerte-mos'],go:'Se hjertet',
  s:'Mørkerøde roser, hvide kalla og brudeslør på et hjerte af mos.',
  d:'Et hjerte af frisk, grøn mos med en bue af mørkerøde roser, hvide kalla og brudeslør. Hjertet kan stå ved kisten under bisættelsen og lægges på graven bagefter.',
  fl:'Mos, mørkerøde roser, hvide kalla, brudeslør og grønt',co:'Grøn, mørkerød og hvid',oc:'Begravelse, bisættelse og gravsted',sc:'Svag rosenduft'},
 {id:8,c:'baare',n:'Bårebuket, rosa og hvid',p:495,im:['dekoration'],
  s:'Pink roser og hvide liljer i en rolig, høj buket.',
  d:'En værdig bårebuket af pink roser, hvide liljer og løvemund med roligt grønt. Skal den være lysere, mørkere eller uden liljer, så sig til, så tilpasser vi den.',
  fl:'Pink roser, hvide liljer, løvemund og grønt',co:'Pink, hvid og grøn',oc:'Bisættelse og begravelse',sc:'Liljerne dufter kraftigt',note:'Liljer er giftige for katte.'},
 {id:13,c:'baare',n:'Gravdekoration med gran',p:449,im:['grav-gran'],go:'Se mere',
  s:'Gran, dybrøde roser, grankogler og tørrede strå.',
  d:'En lang, liggende dekoration af friske grangrene med dybrøde roser, grankogler, tørrede strå og et bånd i naturfarve. Den er lavet til at ligge på graven eller gravstenen og holder sig flot i den kolde tid.',
  fl:'Gran, røde roser, grankogler og tørrede strå',co:'Grøn, dybrød og natur',oc:'Gravsted, mindedage og jul',sc:'Frisk duft af gran'}
];

/* which pages each bouquet shows up on (a bouquet can be in many). The shop should adjust these. */
const TAGS={
 1:['foedselsdag','tak','tillykke','god-bedring','efteraar','vinter','jul'],
 10:['foedselsdag','tillykke','studenter','konfirmation','efteraar','vinter','jul'],
 2:['tak','god-bedring','ny-baby','konfirmation','studenter','paaske','kvindernes-kampdag','mors-dag','foraar','sommer'],
 3:['kaerlighed','valentinsdag','foedselsdag','mors-dag','vinter'],
 4:['kaerlighed','valentinsdag','tillykke','foedselsdag','mors-dag','kvindernes-kampdag','paaske','konfirmation','foraar','sommer'],
 5:['vinter'],11:['sommer'],9:['efteraar','vinter'],6:['foraar','sommer'],7:[],
 12:['allehelgen'],8:[],13:['allehelgen','jul','vinter'],
 14:['foedselsdag','tillykke','kaerlighed','valentinsdag','mors-dag','vinter'],
 15:['foedselsdag','tillykke','tak','jul','vinter'],
 16:['foedselsdag','tak','god-bedring','mors-dag','kvindernes-kampdag','foraar','paaske'],
 17:['vinter'],18:[],
 19:['kaerlighed','valentinsdag','foedselsdag','efteraar','vinter','jul'],
 20:['foedselsdag','tillykke','tak','studenter','sommer','efteraar'],
 21:['tak','ny-baby','konfirmation','studenter','god-bedring','foraar','paaske'],
 22:['foedselsdag','mors-dag','kvindernes-kampdag','ny-baby','god-bedring','foraar','sommer'],
 23:['foedselsdag','tak','tillykke','god-bedring','studenter','mors-dag','foraar','sommer'],
 24:['allehelgen']
};
/* order on "Mest populære" (placeholder until the shop knows its real best sellers) */
const RANK={1:1,14:2,22:3,19:4,10:5,20:6,15:7,2:8,3:9,21:10,16:11,11:12};
P.forEach(p=>{p.t=TAGS[p.id]||[];p.r=RANK[p.id]||0});

/* dates: today in Copenhagen, holidays, seasons */
const NOW=()=>{const [y,m,d]=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Copenhagen'}).format(new Date()).split('-').map(Number);return new Date(y,m-1,d)};
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return new Date(y,Math.floor(n/31)-1,n%31+1)}
const nthSun=(y,mo,n)=>{const d=new Date(y,mo,1);return new Date(y,mo,1+(7-d.getDay())%7+7*(n-1))};
const MON=['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december'];
const dk=d=>d.getDate()+'. '+MON[d.getMonth()];
const fix=(mo,da)=>y=>new Date(y,mo,da);
const HOL=[
 {k:'valentinsdag',n:'Valentinsdag',s:fix(1,14),e:fix(1,14),im:'bryllup-gardin',d:'Kærlighedsbuketter og romantiske roser til Valentinsdag den 14. februar. Du kan bestille dem hele året.'},
 {k:'kvindernes-kampdag',n:'Kvindernes kampdag',s:fix(2,8),e:fix(2,8),im:'buket-bordeaux-2',d:'Blomster til kvinderne i dit liv den 8. marts.'},
 {k:'paaske',n:'Påske',s:easter,e:easter,im:'hvid-roser-2',d:'Lyse og friske buketter til påskebordet og påskefrokosten.'},
 {k:'konfirmation',n:'Konfirmation',s:fix(3,1),e:fix(4,31),lab:'April og maj',im:'dekoration',d:'Buketter til konfirmanden og til festbordet. Konfirmationerne ligger i april og maj.'},
 {k:'mors-dag',n:'Mors dag',s:y=>nthSun(y,4,2),e:y=>nthSun(y,4,2),im:'bryllup-stol',d:'Sig tak til mor med en smuk buket. Mors dag er anden søndag i maj.'},
 {k:'studenter',n:'Studenter',s:fix(5,10),e:fix(5,30),lab:'Juni',im:'flag-buket',d:'Festlige buketter til den nye student, gerne med flag.'},
 {k:'allehelgen',n:'Allehelgen',s:y=>nthSun(y,10,1),e:y=>nthSun(y,10,1),im:'hjerte-mos',d:'Hjerter og dekorationer til graven, når vi mindes vores kære den første søndag i november.'},
 {k:'jul',n:'Jul og nytår',s:fix(11,1),e:fix(11,31),lab:'December',im:'grav-gran',d:'Buketter og dekorationer med gran, kogler og dybrøde roser til jul og nytår.'}
];
const isNow=h=>{const t=NOW(),y=t.getFullYear();return t>=h.s(y)&&t<=h.e(y)};
const holSorted=()=>{const t=NOW(),y=t.getFullYear();return HOL.map(h=>({...h,dt:t<=h.e(y)?h.s(y):h.s(y+1)})).sort((a,b)=>a.dt-b.dt)};
const holLabel=h=>h.lab||dk(h.dt);
const SEAS=[
 {k:'foraar',n:'Forår',m:[2,3,4],im:'dekoration',d:'Lyse og friske blomster, når foråret kommer.'},
 {k:'sommer',n:'Sommer',m:[5,6,7],im:'hvid-roser',d:'Lette sommerbuketter i lyse farver.'},
 {k:'efteraar',n:'Efterår',m:[8,9,10],im:'buket-bordeaux',d:'Dybe, varme farver til de mørke måneder.'},
 {k:'vinter',n:'Vinter',m:[11,0,1],im:'flag-buket',d:'Gran, kogler og dybrøde roser til den kolde tid.'}
];
const curSeason=()=>SEAS.find(s=>s.m.includes(NOW().getMonth())).k;
const OCC=[{k:'kaerlighed',n:'Kærlighed'},{k:'tak',n:'Sig tak'},{k:'tillykke',n:'Tillykke'},{k:'god-bedring',n:'God bedring'},{k:'ny-baby',n:'Ny baby'},{k:'under-350',n:'Under 350 kr.'}];

/* every list page. f = which bouquets, h1/d = heading and intro (also what Google reads) */
const COL={
 populaere:{n:'Mest populære',g:'populaere',h1:'Mest populære buketter',d:'De buketter, flest vælger hos os. Bundet i hånden på Holmbladsgade og leveret fra i morgen.',f:p=>p.r>0,o:(a,b)=>a.r-b.r},
 buketter:{n:'Buketter',g:'buketter',d:'Friske buketter, bundet i hånden. Til fødselsdag, tak og kærlighed.',f:p=>p.c=='buketter',sub:'occ'},
 kaerlighed:{n:'Kærlighed',g:'buketter',h1:'Kærlighedsbuketter',d:'Romantiske buketter med roser til kæresten, konen eller hende, du holder af. Hele året, ikke kun til Valentinsdag.',sub:'occ'},
 tak:{n:'Sig tak',g:'buketter',h1:'Buketter til at sige tak',d:'Sig tak til en kollega, en nabo eller en god ven med en frisk buket.',sub:'occ'},
 tillykke:{n:'Tillykke',g:'buketter',h1:'Tillykke-buketter',d:'Til jubilæum, nyt job, nyt hjem og alle de andre store dage.',sub:'occ'},
 'god-bedring':{n:'God bedring',g:'buketter',h1:'God bedring-buketter',d:'En hilsen til en, der er syg eller på hospitalet. Vi kan levere til hospitaler og plejehjem.',sub:'occ'},
 'ny-baby':{n:'Ny baby',g:'buketter',h1:'Buketter til den nye baby',d:'Lyse og rolige buketter til de nye forældre.',sub:'occ'},
 'under-350':{n:'Under 350 kr.',g:'buketter',h1:'Buketter under 350 kr.',d:'Smukke buketter til en mindre pris.',f:p=>p.c=='buketter'&&p.p<350,sub:'occ'},
 foedselsdag:{n:'Fødselsdag',g:'foedselsdag',h1:'Fødselsdagsbuketter',d:'Buketter til fødselsdagen, med eller uden flag. Bestil i dag, så leverer vi i morgen.'},
 hojtider:{n:'Højtider',g:'hojtider',over:'hol',d:'Buketter til årets højtider. Den næste højtid står først.'},
 saeson:{n:'Sæson',g:'saeson',over:'seas',d:'Blomster efter årstiden. Vælg en årstid.'},
 bryllup:{n:'Bryllup',g:'bryllup',d:CATS.bryllup.t+'. '+CATS.bryllup.d,f:p=>p.c=='bryllup'},
 baare:{n:'Bårebuketter',g:'baare',u:CATS.baare.u,d:CATS.baare.t+'. '+CATS.baare.d,f:p=>p.c=='baare'}
};
HOL.forEach(h=>COL[h.k]={n:h.n,g:'hojtider',d:h.d,sub:'hol'});
SEAS.forEach(s=>COL[s.k]={n:s.n,g:'saeson',h1:s.n+'sbuketter',d:s.d,sub:'seas'});
COL.foraar.h1='Forårsbuketter';COL.efteraar.h1='Efterårsbuketter';COL.sommer.h1='Sommerbuketter';COL.vinter.h1='Vinterbuketter';
const inCol=k=>P.filter(COL[k].f||(p=>p.t.includes(k))).sort(COL[k].o||(()=>0));
const NAV=[
 {k:'populaere',n:'Populære',ms:1},
 {k:'buketter',n:'Buketter',mm:'occ'},
 {k:'foedselsdag',n:'Fødselsdag',ms:1,lst:1},
 {k:'hojtider',n:'Højtider',mm:'hol'},
 {k:'saeson',n:'Sæson',mm:'seas'},
 {k:'bryllup',n:'Bryllup'},
 {k:'baare',n:'Bårebuketter'},
 {k:'gaver',n:'Gaver og kort'}
];
const PH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h3l1.6 4.4-2.1 1.4a11.5 11.5 0 005.6 5.6l1.4-2.1 4.4 1.6v3a2 2 0 01-2.2 2A16.5 16.5 0 014.6 5.7a2 2 0 012-2.2z"/></svg>';
const MAPQ='Holmbladsgade+11,+2300+K%C3%B8benhavn+S';
const MAPHOLD=`<div class="pin"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><button type="button" class="mapbtn" data-map>Vis kort</button><span>Kortet hentes fra Google Maps.</span></div>`;
const MAPIFRAME=`<iframe title="Kort over Blomsterhuset, Holmbladsgade 11" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${MAPQ}&amp;z=16&amp;hl=da&amp;output=embed"></iframe>`;
const DIR=`https://www.google.com/maps/dir/?api=1&amp;destination=${MAPQ}`;
const cart=[];
const prod=id=>P.find(p=>p.id==id);
/* gifts and cards. Prices are placeholders. o = choices, lvl = price level shown as dots */
const ADD=[
 {id:'kort',g:'kort',n:'Håndskrevet kort',p:35,img:'kort-foto',s:'Vi skriver din hilsen i hånden på et smukt kort, som følger med buketten.',ol:'Motiv',o:['Tillykke','Tak','Kærlighed','Uden motiv'],ill:'card'},
 {id:'sidste',g:'kort',n:'Sidste hilsen-kort',p:35,img:'kort-sidste',s:'Et stille kort til bisættelsen eller begravelsen. Vi skriver din hilsen i hånden.',ill:'card2'},
 {id:'vin1',g:'vin',n:'Hyggevin',p:99,img:'vin-hygge',lvl:1,s:'En god og let vin til hverdagen og hyggen.',ol:'Hvilken slags vin?',o:['Rød','Hvid','Bobler','Rosé'],ill:'wine'},
 {id:'vin2',g:'vin',n:'Festvin',p:149,img:'vin-fest',lvl:2,s:'Mere fylde og smag. Til fødselsdagen og den gode middag.',ol:'Hvilken slags vin?',o:['Rød','Hvid','Bobler','Rosé'],ill:'wine'},
 {id:'vin3',g:'vin',n:'Luksusvin',p:249,img:'vin-luksus',lvl:3,s:'Til de helt store dage. En flaske, man husker.',ol:'Hvilken slags vin?',o:['Rød','Hvid','Bobler','Rosé'],ill:'wine'}
];
const addon=id=>ADD.find(a=>a.id==id);
const isAdd=l=>!!addon(l.id);
const lp=l=>isAdd(l)?addon(l.id).p:prod(l.id).p+(l.band?BAND_P:0);
const lname=l=>isAdd(l)?addon(l.id).n:prod(l.id).n;
const lsub=l=>isAdd(l)?(l.opt||''):(l.band?'Bånd: "'+l.band.t+'"'+(l.band.f?', fra '+l.band.f:''):'');
const lsubL=l=>isAdd(l)?lsub(l).toLowerCase():lsub(l);
/* forms are sent by our own click (and Enter, where asked), not by the browser, so they also work in
   previews that block normal form sending */
function onSend(form,fn,enter){
 form.addEventListener('submit',e=>{e.preventDefault();fn()});
 $$('button[type=submit]',form).forEach(b=>{b.type='button';b.addEventListener('click',()=>fn())});
 if(enter)form.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.tagName=='INPUT'&&!['checkbox','radio'].includes(e.target.type)){e.preventDefault();fn()}});
}
const BAND_P=95,BANDT=['Hvil i fred','Tak for alt','Vi savner dig','Æret være dit minde'];
const ICO_ERR='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 16.5v.5"/></svg>';
const EMAIL_RE=/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;
/* red marks for any form: frame, short message under the field, a count near the button */
function markForm(f,go,sumEl){
 $$('.err',f).forEach(e=>e.remove());$$('.bad',f).forEach(e=>e.classList.remove('bad'));
 const seen=new Set(),bad=[];
 [...f.elements].forEach(x=>{if(!x.willValidate||x.checkValidity())return;const h=x.type=='radio'?x.closest('.opt'):x;if(seen.has(h))return;seen.add(h);bad.push([x,h])});
 bad.forEach(([x,h])=>{h.classList.add('bad');const e=document.createElement('p');e.className='err';const r=x.type=='radio'?f.querySelector(`[name="${x.name}"][data-err]`):x;
  e.innerHTML=ICO_ERR+'<span>'+(x.validity.valueMissing?((r&&r.dataset.err)||'Udfyld dette felt'):x.validationMessage)+'</span>';h.after(e)});
 if(sumEl){sumEl.hidden=!bad.length;if(bad.length)sumEl.innerHTML=ICO_ERR+`<span>${bad.length==1?'Der mangler 1 oplysning.':'Der mangler '+bad.length+' oplysninger.'} Vi har markeret ${bad.length==1?'den':'dem'} med rødt.</span>`}
 if(go&&bad.length){const [x,h]=bad[0];h.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});if(x.type!='radio')setTimeout(()=>x.focus({preventScroll:true}),reduce?0:450)}
 return !bad.length;
}
const ILLS={
 card:'<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="32" y="16" width="96" height="88" rx="2" fill="#fffdf8" stroke="#c9a073" stroke-width="1.4"/><g fill="none" stroke="#7a5532" stroke-width="1.6" stroke-linecap="round"><path d="M48 52c4-6 8 5 12 0s8 5 12 0 8 5 12 0 8 5 12 0"/><path d="M48 66c4-6 8 5 12 0s8 5 12 0 8 5 12 0 8 5 12 0 6 4 8 0"/><path d="M48 80c4-6 8 5 12 0s8 5 12 0"/><path d="M86 86c4-2 10-2 14 0"/></g><g fill="none" stroke="#2fa57c" stroke-width="1.3" stroke-linecap="round"><path d="M110 40c-2-8 0-14 4-18"/><path d="M110 34c-5 0-8-3-8-7 5 0 8 3 8 7zM112 28c4-1 6-4 6-8-4 1-6 4-6 8z"/></g></svg>',
 card2:'<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="32" y="16" width="96" height="88" rx="2" fill="#fffdf8" stroke="#7a5532" stroke-width="1.4"/><rect x="38" y="22" width="84" height="76" rx="1" fill="none" stroke="#c9a073" stroke-width=".8"/><g fill="none" stroke="#10231b" stroke-width="1.3" stroke-linecap="round"><path d="M80 78c0-14 1-26 0-38"/><path d="M80 60c-7-1-11-5-11-11 7 0 11 4 11 11zM80 50c7-1 11-5 11-11-7 0-11 4-11 11zM80 42c-4-2-6-5-5-10 4 2 5 5 5 10z"/></g><path d="M62 88h36" stroke="#7a5532" stroke-width="1.4" stroke-linecap="round"/></svg>',
 wine:'<svg viewBox="0 0 160 120" aria-hidden="true"><g fill="none" stroke="#10231b" stroke-width="1.5" stroke-linejoin="round"><path d="M70 8h12v24c0 6 11 10 11 22v52a4 4 0 0 1-4 4H63a4 4 0 0 1-4-4V54c0-12 11-16 11-22z" fill="#fffdf8"/><path d="M70 14h12"/></g><rect x="63" y="64" width="26" height="24" rx="1" fill="#f4efe5" stroke="#c9a073" stroke-width="1.2"/><path d="M68 72h16M70 78h12" stroke="#7a5532" stroke-width="1.2" stroke-linecap="round"/><g fill="none" stroke="#10231b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M106 56h22c0 15-4 24-11 24s-11-9-11-24z" fill="#fffdf8"/><path d="M117 80v22M108 102h18"/></g><path d="M107.5 64h19c-1 9-4 13-9.5 13s-8.5-4-9.5-13z" fill="#c9a073" opacity=".55"/></svg>'
};
const ILL=a=>a.img?im(a.img):ILLS[a.ill];
const svgUrl=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace(' aria-hidden="true"',' xmlns="http://www.w3.org/2000/svg"'));
const cnt=()=>cart.reduce((a,b)=>a+b.qty,0);
const upd=()=>{try{localStorage.setItem('bh-cart',JSON.stringify(cart))}catch(_){}const n=cnt();$('#cc').textContent=n;$('.cartbtn').setAttribute('aria-label','Kurv, '+n+(n==1?' vare':' varer'))};
const tmr=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Copenhagen'}).format(new Date(Date.now()+864e5));
const im=(k,alt,extra='')=>`<img src="${IMG[k]}" alt="${esc(alt==null?(ALT[k]||''):alt)}" ${extra}${SERVER&&!/loading=/.test(extra)?' loading="lazy" decoding="async"':''}>`;

/* ---------- small generative pieces for the hero ---------- */
function rng(seed){let s=seed>>>0;return()=>{s+=0x6D2B79F5;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function sprig(seed,n){
 const r=rng(seed),W=400,H=700,P0=[W*.46,H],P1=[W*.16,H*.66],P2=[W*.84,H*.36],P3=[W*.5,H*.02];
 const bz=t=>{const u=1-t;return[u*u*u*P0[0]+3*u*u*t*P1[0]+3*u*t*t*P2[0]+t*t*t*P3[0],u*u*u*P0[1]+3*u*u*t*P1[1]+3*u*t*t*P2[1]+t*t*t*P3[1]]};
 const tg=t=>{const u=1-t;return Math.atan2(3*u*u*(P1[1]-P0[1])+6*u*t*(P2[1]-P1[1])+3*t*t*(P3[1]-P2[1]),3*u*u*(P1[0]-P0[0])+6*u*t*(P2[0]-P1[0])+3*t*t*(P3[0]-P2[0]))};
 let o=`<path pathLength="1" style="--i:0" d="M${P0}C${P1} ${P2} ${P3}"/>`;
 for(let k=0;k<n;k++){
  const t=.08+.88*k/n,[x,y]=bz(t),side=k%2?1:-1,a=(tg(t)+side*(.85+r()*.4))*180/Math.PI;
  const L=64-44*t+r()*12,w=L*(.4+r()*.12);
  o+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"><path pathLength="1" style="--i:${k+2}" d="M0 0Q${L*.45} ${-w} ${L} 0Q${L*.45} ${w} 0 0"/><path pathLength="1" style="--i:${k+3}" d="M0 0L${L*.9} 0"/></g>`;
 }
 return `<svg class="sprig" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${o}</svg>`;
}
function fir(x,base,h,w,r){
 const t=6+Math.floor(r()*4),top=base-h,R=[],L=[];
 for(let i=1;i<=t;i++){const f=i/t,y=top+h*f*.94,o=(w/2)*(.26+.74*f)*(.88+r()*.24),n=o*(.36+r()*.12);R.push([x+o,y],[x+n,y-h*.014]);L.push([x-o,y],[x-n,y-h*.014])}
 const k=w*.03,q=p=>`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
 return `M${x.toFixed(1)} ${top.toFixed(1)}${R.map(q).join('')}L${(x+k).toFixed(1)} ${base}L${(x-k).toFixed(1)} ${base}${L.reverse().map(q).join('')}Z`;
}
function treeline(seed,n,hMin,hMax,fill,op,edges,H=520){
 const W=1600,r=rng(seed);let d='';
 for(let i=0;i<n;i++){
  const h=hMin+Math.pow(r(),1.4)*(hMax-hMin),w=h*(.27+r()*.07);
  let x=-30+r()*(W+60);
  if(edges&&r()<.88){x=r()<.45?-20+r()*W*.22:W*.74+r()*W*.28}
  d+=fir(x,H+6,h,w,r);
 }
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="${d}" fill="${fill}" fill-opacity="${op}"/></svg>`;
}
function motes(host,n){const r=rng(7);let h='';for(let i=0;i<n;i++){h+=`<i class="mote" style="left:${(r()*100).toFixed(1)}%;top:${(25+r()*75).toFixed(1)}%;--s:${(2+r()*4).toFixed(1)}px;--d:${(9+r()*10).toFixed(1)}s;--delay:${(-r()*14).toFixed(1)}s;--dx:${((r()-.5)*90).toFixed(0)}px"></i>`}host.innerHTML=h}
/* the three rows of spruce in the hero; the front row has the colour of the band below, so they melt together */
function heroTrees(hero){if(!hero)return;const L=document.documentElement.getAttribute('data-theme')=='light';
 $('.tl.f1',hero).innerHTML=treeline(3,46,100,215,L?'#a8ccb9':'#2a5a49',L?.55:.5);
 $('.tl.f2',hero).innerHTML=treeline(8,30,140,285,L?'#6f9f88':'#173a2e',L?.8:.92);
 $('.tl.f3',hero).innerHTML=treeline(21,16,230,430,L?'#efe9de':'#0b1813',1,true);}
function heroFx(){
 const hero=$('.hero');if(!hero)return;
 $('.sp.r',hero).innerHTML=sprig(29,13);
 heroTrees(hero);
 motes($('.motes',hero),reduce?0:24);
 if(!reduce&&matchMedia('(hover:hover)').matches){hero.addEventListener('mousemove',e=>{const b=hero.getBoundingClientRect();hero.style.setProperty('--px',((e.clientX-b.left)/b.width-.5).toFixed(3));hero.style.setProperty('--py',((e.clientY-b.top)/b.height-.5).toFixed(3))})}
}
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null;
function reveal(){$$('.rv').forEach(el=>{if(io)io.observe(el);else el.classList.add('in')})}

/* ---------- pieces ---------- */
const card=p=>`<a class="card rv" href="#/p/${p.id}"><div class="ph">${im(p.im[0],undefined,'decoding="async"')}${p.tag?`<span class="tag">${esc(p.tag)}</span>`:''}<span class="view">${p.go||'Se buketten'}</span></div><div class="ct"><h3>${esc(p.n)}</h3><p>${esc(p.s)}</p><div class="pr">${kr(p.p)}</div><span class="go2">${p.go||'Se buketten'} ${ARW}</span></div></a>`;
const tile=k=>{const c=CATS[k];return `<a class="tile rv" href="#/${k}">${im(TILE[k],undefined,'decoding="async"')}<span class="ln"></span><div class="tx"><div class="no">${c.no}</div><h3>${c.n}</h3><p>${c.d}</p><span class="go">Se udvalget ${ARW}</span></div></a>`};
const ICON={
 sprig:'<svg viewBox="0 0 32 32"><path d="M16 30C15 21 17 11 16 2"/><path d="M16 24C10 23 6 19 6 14c6 0 10 3 10 10zM16 17c6-1 10-5 10-10-6 0-10 3-10 10z"/></svg>',
 clock:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><path d="M16 9v7l5 3"/></svg>',
 shop:'<svg viewBox="0 0 32 32"><path d="M4 12l2-7h20l2 7M5 12v15h22V12M4 12c0 3 4 3 4 0 0 3 5 3 5 0 0 3 6 3 6 0 0 3 5 3 5 0 0 3 4 3 4 0M13 27v-8h6v8"/></svg>',
 phone:'<svg viewBox="0 0 32 32"><rect x="9" y="3" width="14" height="26" rx="3"/><path d="M14 25h4"/></svg>'
};

/* ---------- pages ---------- */
function home(m){
 const pop=inCol('populaere').slice(0,4),hp=prod(1),nh=holSorted()[0];
 m.innerHTML=`
<section class="hero">
 <div class="layer"><div class="mist a"></div><div class="mist b"></div><div class="mist c"></div>
  <div class="forest" aria-hidden="true"><div class="tl f1"></div><div class="fog fa"></div><div class="tl f2"></div><div class="fog fb"></div><div class="tl f3"></div></div>
  <div class="beam a"></div><div class="beam b"></div><div class="sp r"></div><div class="motes"></div></div>
 <div class="wrap">
  <div>
   <div class="eyebrow">Amagerbro · <span class="nb">Håndbundne buketter</span></div>
   <h1>Blomster med duft af <em>morgen</em></h1>
   <p class="lead">Friske buketter, bundet i hånden tidligt om morgenen hos Blomsterhuset på Holmbladsgade. Få dem leveret fra i morgen, eller hent dem hos os.</p>
   <div class="cta"><a class="btn cream" href="#/buketter">Se buketterne ${ARW}</a><a class="btn ghost" href="#/sadan">Sådan bestiller du</a></div>
   <div class="chips"><span>Levering fra i morgen</span><span>Afhentning i butikken</span><span>Betal med MobilePay</span></div>
  </div>
  <div class="stage">
   <div class="glow"></div>
   <div class="frame">${im('buket-bordeaux')}</div>
   <a class="pick" href="#/p/1"><small>Månedens buket</small><strong>${esc(hp.n)}</strong><span>${kr(hp.p)}<i>${ARW}</i></span></a>
  </div>
 </div>
</section>
<section class="trust"><div class="wrap">
 <div class="tr">${ICON.sprig}<div><b>Håndbundne buketter</b><span>Bundet tidligt om morgenen</span></div></div>
 <div class="tr">${ICON.clock}<div><b>Levering fra i morgen</b><span>Vælg tidsrum: <span class="nb">10-12</span>, <span class="nb">12-15</span> eller <span class="nb">15-18</span></span></div></div>
 <div class="tr">${ICON.shop}<div><b>Afhentning i butikken</b><span>Holmbladsgade 11, Amagerbro</span></div></div>
 <div class="tr">${ICON.phone}<div><b>Betal med MobilePay</b><span>Godkend nemt i appen</span></div></div>
</div></section>
<section class="nhs"><div class="wrap"><a class="nexth rv" href="#/${nh.k}"><span><small>${isNow(nh)?'Lige nu':'Næste højtid'}</small><b>${nh.n}</b><span class="d">${holLabel(nh)}</span></span><span class="go3">Se buketterne ${ARW}</span></a></div></section>
<section class="sec"><div class="wrap">
 <div class="sh rv"><div><div class="eyebrow">Udvalg</div><h2>Find den rigtige buket</h2></div><a class="more" href="#/buketter">Se alle buketter</a></div>
 <div class="tiles">${Object.keys(CATS).map(tile).join('')}</div>
</div></section>
<section class="sec tight"><div class="wrap">
 <div class="sh rv"><div><div class="eyebrow">Populære</div><h2>Mest populære lige nu</h2></div><a class="more" href="#/populaere">Se alle populære</a></div>
 <div class="grid">${pop.map(card).join('')}</div>
</div></section>
<section class="sec tight"><div class="wrap">
 <div class="band rv">
  <div class="ph">${im('bryllup-brud',undefined,'decoding="async"')}${im('kaskade',undefined,'decoding="async"')}${im('hvid-roser-2',undefined,'decoding="async"')}</div>
  <div class="tx"><div class="eyebrow">Bryllup</div><h2>Til jeres dag</h2><p>Brudebuketter og buketter til brudepigerne. Fortæl os om jeres dag, farver og stemning, så sammensætter vi blomsterne sammen med jer.</p><div class="cta"><a class="btn ink" href="#/bryllup-snak">Book en snak ${ARW}</a><a class="tk" href="#/bryllup">Se bryllupsbuketterne</a></div></div>
 </div>
</div></section>
<section class="sec" id="sadan"><div class="wrap">
 <div class="sh rv"><div><div class="eyebrow">Bestilling</div><h2>Sådan bestiller du</h2></div></div>
 <div class="steps">
  <div class="step rv"><div class="n">01</div><h3>Vælg din buket</h3><p>Find en buket i udvalget. Du skal ikke oprette en konto.</p></div>
  <div class="step rv" style="--d:.12s"><div class="n">02</div><h3>Fortæl os hvor og hvornår</h3><p>Levering fra næste dag i tidsrummene <span class="nb">10-12</span>, <span class="nb">12-15</span> eller <span class="nb">15-18</span>. Eller hent den hos os.</p></div>
  <div class="step rv" style="--d:.24s"><div class="n">03</div><h3>Betal med MobilePay</h3><p>Godkend i appen, så binder vi buketten.</p></div>
 </div>
 <div class="promise rv">Bestil i dag, så leverer vi tidligst i morgen.</div>
</div></section>
<section class="sec tight"><div class="wrap"><div class="visit shopv rv"><div class="sph">${im('butik',undefined,'decoding="async"')}</div><div class="tx"><div class="eyebrow">Besøg os</div><h2>Holmbladsgade 11</h2><p class="adr">2300 København S</p><p class="sv">Kom forbi og se alle blomsterne. Her kan du også hente din buket.</p><a class="btn ink" href="${SHOP.href}">${PH}Ring ${SHOP.tel}</a><dl class="hrs">${HRSH()}</dl><a class="fd" href="${DIR}" target="_blank" rel="noopener">Find vej <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a></div></div></div></section>
<section class="sec tight" id="faq"><div class="wrap"><div class="faq rv"><div class="eyebrow">Spørgsmål</div><h2>Ofte stillede spørgsmål</h2>${faqList(6)}<div class="more2">Fandt du ikke svaret? Ring til os på ${TEL}<br><a class="btn ink" href="#/faq">Se alle spørgsmål ${ARW}</a></div></div></div></section>`;
 heroFx();
}
function pdp(m,id){
 const p=prod(id);if(!p)return home(m);
 const c=CATS[p.c],others=P.filter(x=>x.id!=p.id&&x.c==p.c).concat(P.filter(x=>x.id!=p.id&&x.c!=p.c)).slice(0,4);
 m.innerHTML=`<div class="wrap"><div class="phead" style="padding-bottom:0"><div class="crumb"><a href="#/">Forside</a> / <a href="#/${p.c}">${c.n}</a> / ${esc(p.n)}</div></div>
 <div class="pdp">
  <div class="gal"><div class="main" id="gm">${im(p.im[0])}</div>${p.im.length>1?`<div class="th">${p.im.map((k,i)=>`<button type="button" class="${i?'':'on'}" data-k="${k}" aria-label="Se billede ${i+1}">${im(k,'')}</button>`).join('')}</div>`:''}</div>
  <div class="info">
   <div class="eyebrow">${c.n}</div><h1>${esc(p.n)}</h1>
   <div class="price" id="pp"></div>
   ${p.vase?`<p class="vnote"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>Vasen på billedet medfølger ikke</p>`:''}
   <p class="desc">${esc(p.d)}</p>
   <dl class="facts2">${[['Blomster',p.fl],['Farver',p.co],['Passer til',p.oc],['Duft',p.sc]].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
   ${p.note?`<p class="pnote">${esc(p.note)}</p>`:''}
   ${p.c=='baare'?`<div class="panel pband"><h3>Sørgebånd</h3><p class="note2">Et bånd med tekst på buketten. Den ene ende har jeres hilsen, den anden jeres navne.</p><div class="ch"><input type="checkbox" id="bk"><label for="bk">Ja, tilføj sørgebånd (+${BAND_P} kr.)</label></div><div id="bkf" hidden><label class="l" for="bt">Tekst på båndet</label><div class="sugg">${BANDT.map(x=>`<button type="button">${x}</button>`).join('')}</div><input type="text" id="bt" maxlength="80" placeholder="Skriv selv eller tryk på et forslag"><p class="err" id="bte" hidden>${ICO_ERR}<span>Skriv teksten til båndet</span></p><label class="l" for="bf">Fra (jeres navne)</label><input type="text" id="bf" maxlength="80" placeholder="fx Anne og Peter"><p class="note2 bcnt"><b id="bcn">0</b> af 80 tegn i alt, så teksten kan stå pænt på båndet.</p></div></div>`:''}
   ${p.c=='bryllup'?`<a class="wsug" href="#/bryllup-snak"><span><b>Vil I tale med os først?</b>Book en snak om jeres bryllup, så ringer vi og hjælper med resten af blomsterne.</span>${ARW}</a>`:''}
   <button class="btn cream" id="addb" type="button">Læg i kurven ${ARW}</button>
   <p class="nt">Bestil senest dagen før. Skal det gå hurtigere, så ring til os på ${TEL}.</p>
   <div class="acc">
    <details open><summary>Levering</summary><p>Bestil senest dagen før, så leverer vi på den dag, du vælger. Du vælger selv tidsrummet: <span class="nb">10-12</span>, <span class="nb">12-15</span> eller <span class="nb">15-18</span>. Prisen for levering ser du i kassen, når du har skrevet adressen.</p></details>
    <details><summary>Afhentning</summary><p>Vælg dagen i kassen, og hent buketten på Holmbladsgade 11. Vi har åbent ${HTXT}.</p></details>
    <details><summary>Pleje af blomsterne</summary><p>Skær stilkene skråt over, brug rent vand og stil buketten køligt og væk fra direkte sol.</p></details>
   </div>
   <p class="ask">Spørgsmål til buketten? Ring til os på ${TEL}</p>
  </div>
 </div>
 <div class="sh rv" style="margin-top:56px"><div><div class="eyebrow">Se også</div><h2>Flere buketter</h2></div></div>
 <div class="grid">${others.map(card).join('')}</div></div>`;
 const wed=p.c=='bryllup',bx=$('#bk'),price=()=>p.p+(bx&&bx.checked?BAND_P:0);
 const setP=()=>{$('#pp').textContent=kr(price());$('#bbp').textContent=kr(price())};
 $('#bbs').textContent=p.n;setP();$('#bba').textContent='Læg i kurven';
 if(bx){
  bx.addEventListener('change',()=>{$('#bkf').hidden=!bx.checked;setP()});
  $$('.sugg button',m).forEach(b=>b.addEventListener('click',()=>{$('#bt').value=b.textContent;$('#bt').dispatchEvent(new Event('input'))}));
  const bt=$('#bt'),bf=$('#bf'),BMAX=80;
  const cnt=e=>{const me=e&&e.target===bf?bf:bt,other=me===bt?bf:bt;if(bt.value.length+bf.value.length>BMAX)me.value=me.value.slice(0,BMAX-other.value.length);
   bt.maxLength=BMAX-bf.value.length;bf.maxLength=BMAX-bt.value.length;$('#bcn').textContent=bt.value.length+bf.value.length;
   if(bt.value.trim()){$('#bte').hidden=true;bt.classList.remove('bad')}};
  bt.addEventListener('input',cnt);bf.addEventListener('input',cnt);
 }
 const buy=()=>{
  let band=null;
  if(bx&&bx.checked){const tx=$('#bt').value.trim();if(!tx){$('#bt').classList.add('bad');$('#bte').hidden=false;$('#bt').scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});return}band={t:tx,f:$('#bf').value.trim()}}
  add(p.id,band)};
 $$('.th button',m).forEach(b=>b.addEventListener('click',()=>{$$('.th button',m).forEach(x=>x.classList.toggle('on',x===b));$('#gm').innerHTML=im(b.dataset.k)}));
 $('#addb').addEventListener('click',buy);
 $('#bba').onclick=buy;
 $('#bb').classList.add('on');document.body.classList.add('has-bb');
}

/* ---------- main menu and drawer ---------- */
const CV='<svg class="cv" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const BURGER='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
function subItems(t){
 if(t=='occ')return [{k:'buketter',n:'Alle buketter'}].concat(OCC.map(o=>({k:o.k,n:o.n})));
 if(t=='hol')return holSorted().map((h,i)=>({k:h.k,n:h.n,x:holLabel(h),nx:i?'':(isNow(h)?'Nu':'Næste')}));
 return SEAS.map(s=>({k:s.k,n:s.n,nx:s.k==curSeason()?'Nu':''}));
}
/* photos in the dropdown menus are only fetched when a menu is about to open (or a moment after the page is ready on big screens) */
const mmHTML=t=>mmHTML0(t).replace(/<img src="/g,'<img data-src="');
function mmWake(root){$$('img[data-src]',root).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')})}
function mmHTML0(t){
 if(t=='seas')return `<div class="in"><div class="seas">${SEAS.map(s=>`<a href="#/${s.k}">${im(s.im,'')}${s.k==curSeason()?'<i>Nu</i>':''}<b>${s.n}</b></a>`).join('')}</div></div>`;
 const it=subItems(t),ls=`<div class="ls">${it.map(s=>`<a href="#/${s.k}"><span>${s.n}${s.nx?`<i class="nx">${s.nx}</i>`:''}</span>${s.x?`<small>${s.x}</small>`:''}</a>`).join('')}</div>`;
 if(t=='occ'){const p1=prod(1);return `<div class="in"><div><h4>Buketter til</h4>${ls}</div><a class="feat" href="#/p/1">${im(p1.im[0],'')}<span><small>Månedens buket</small>${esc(p1.n)}</span></a></div>`}
 const h0=holSorted()[0];
 return `<div class="in"><div><h4>Årets højtider</h4>${ls}</div><a class="feat" href="#/${h0.k}">${im(h0.im,'')}<span><small>${isNow(h0)?'Lige nu':'Næste højtid'}</small>${h0.n}</span></a></div>`;
}
function buildNav(){
 $('#tabs').innerHTML=`<button type="button" class="t1 mbtn" id="mbtn" aria-haspopup="dialog">${BURGER}Menu</button>`+
  NAV.map(it=>`<div class="ni${it.ms?' ms':''}${it.lst?' lst':''}"><a class="t1" href="#/${it.k}" data-k="${it.k}"${it.mm?' aria-haspopup="true" aria-expanded="false"':''}>${it.n}${it.mm?CV:''}</a>${it.mm?`<div class="mm">${mmHTML(it.mm)}</div>`:''}</div>`).join('');
 $('#mbtn').addEventListener('click',openDrawer);
}
function openDrawer(){
 const d=$('#drw'),cur=curHash().replace(/^#\/?/,'');
 d.innerHTML=`<div class="dh"><b>MENU</b><button type="button" class="dx" aria-label="Luk menuen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
 <nav aria-label="Menu">${NAV.map(it=>it.mm?`<details${COL[cur]&&COL[cur].g==it.k?' open':''}><summary>${it.n}${CV}</summary><div class="sub">${subItems(it.mm).map(s=>`<a href="#/${s.k}"${s.k==cur?' class="on"':''}><span>${s.n}${s.nx?`<i class="nx">${s.nx}</i>`:''}</span><small>${s.x||''}</small></a>`).join('')}</div></details>`
  :`<a class="dl${it.k==cur?' on':''}" href="#/${it.k}">${it.n}${ARW}</a>`).join('')}<a class="dl${cur=='faq'?' on':''}" href="#/faq">Ofte stillede spørgsmål${ARW}</a><a class="dl${cur=='om'?' on':''}" href="#/om">Om os${ARW}</a></nav>
 <div class="dthm"><span>Tema</span><div class="lang" role="group" aria-label="Tema"><button type="button" data-theme-set="light" aria-pressed="${THEME=='light'}">Lys</button><button type="button" data-theme-set="dark" aria-pressed="${THEME=='dark'}">Mørk</button></div></div><div class="dlang notr"><span>Sprog / Language</span><div class="lang" role="group" aria-label="Sprog / Language"><button type="button" data-lang="da" aria-pressed="${LANG=='da'}" lang="da" title="Dansk">DA</button><button type="button" data-lang="en" aria-pressed="${LANG=='en'}" lang="en" title="English">EN</button></div></div><div class="dfoot"><small>Ring til os</small><br><a href="${SHOP.href}">${SHOP.tel}</a><p>Åbent ${HTXT}.</p></div>`;
 d.showModal();
}
$('#drw').addEventListener('click',e=>{if(e.target===e.currentTarget||e.target.closest('.dx')||e.target.closest('a[href^="#/"],a[href^="/"]'))e.currentTarget.close()});
function navEvents(){
 const nv=$('#tabs');
 const wake=e=>{const ni=e.target.closest&&e.target.closest('.ni');if(ni)mmWake(ni)};
 nv.addEventListener('pointerover',wake);nv.addEventListener('focusin',wake);nv.addEventListener('touchstart',wake,{passive:true});
 addEventListener('load',()=>setTimeout(()=>{if(innerWidth>1080)mmWake(nv)},2500));
 nv.addEventListener('click',e=>{
  const a=e.target.closest('.t1[aria-haspopup="true"]');
  /* touch screens in the wide layout: first tap opens the dropdown, second tap opens the page */
  if(a&&matchMedia('(hover: none)').matches&&innerWidth>1080){const ni=a.parentElement;if(!ni.classList.contains('open')){e.preventDefault();$$('#tabs .ni.open').forEach(x=>{x.classList.remove('open');$('.t1',x).setAttribute('aria-expanded','false')});nv.classList.remove('shut');ni.classList.add('open');a.setAttribute('aria-expanded','true');return}}
  if(e.target.closest('.mm a, a.t1'))closeMenus();
 });
 nv.addEventListener('mouseleave',()=>nv.classList.remove('shut'));
 nv.addEventListener('keydown',e=>{if(e.key=='Tab')nv.classList.remove('shut');if(e.key=='Escape')closeMenus()});
 document.addEventListener('click',e=>{if(!e.target.closest('#tabs'))$$('#tabs .ni.open').forEach(x=>x.classList.remove('open'))});
}
function closeMenus(){const nv=$('#tabs');nv.classList.add('shut');$$('#tabs .ni.open').forEach(x=>{x.classList.remove('open');$('.t1',x).setAttribute('aria-expanded','false')});const f=document.activeElement;if(f&&nv.contains(f))f.blur()}

/* ---------- list pages ---------- */
const ctile=(k,n,sub,badge,img)=>`<a class="ctile rv" href="#/${k}">${im(img,'','decoding="async"')}${badge?`<i>${badge}</i>`:''}<div class="tx"><h3>${n}</h3>${sub?`<small>${sub}</small>`:''}</div></a>`;
function subnav(t,cur){return `<div class="subnav">${subItems(t).map(s=>`<a href="#/${s.k}"${s.k==cur?' class="on" aria-current="page"':''}>${s.n}${s.nx?`<i class="nx">${s.nx}</i>`:''}</a>`).join('')}</div>`}
function collection(m,k){
 const c=COL[k],par=c.g!=k&&COL[c.g]?`<a href="#/${c.g}">${COL[c.g].n}</a> / `:'';
 let cnt='',body;
 if(c.over=='hol')body=`<div class="ctiles">${holSorted().map((h,i)=>ctile(h.k,h.n,holLabel(h),i?'':(isNow(h)?'Nu':'Næste'),h.im)).join('')}</div>`;
 else if(c.over=='seas')body=`<div class="ctiles">${SEAS.map(s=>ctile(s.k,s.n,'',s.k==curSeason()?'Nu':'',s.im)).join('')}</div>`;
 else{const r=inCol(k);cnt=`<div class="cnt">${r.length} ${c.u||(r.length==1?'buket':'buketter')}</div>`;
  body=(c.sub?subnav(c.sub,k):'')+(r.length?`<div class="grid">${r.map(card).join('')}</div>`:`<p class="empty" style="color:var(--mut)">Her kommer snart buketter. Ring gerne til os på ${TEL}.</p>`)}
 m.innerHTML=`<div class="wrap"><div class="phead"><div class="crumb"><a href="#/">Forside</a> / ${par}${c.n}</div><h1>${c.h1||c.n}</h1><p>${c.d}</p>${cnt}</div>${k=='bryllup'?`<div class="wcta"><a class="nexth" href="#/bryllup-snak"><span><small>Bryllup</small><b>Book en snak om jeres bryllup</b><span class="d2">Vi aftaler blomster, farver og pris sammen med jer.</span></span><span class="go3">Book en snak ${ARW}</span></a></div>`:''}${body}</div>`;
 document.title=(c.h1||c.n)+' | Blomsterhuset';
}

/* ---------- Om os and Erhverv ---------- */
const HRSH=()=>SHOP.hours.map(([d,h])=>`<div><dt>${d}</dt><dd>${h}</dd></div>`).join('');
function omPage(m){
 m.innerHTML=`<div class="wrap"><div class="phead"><div class="crumb"><a href="#/">Forside</a> / Om os</div><h1>Om Blomsterhuset</h1><p>En blomsterbutik på Holmbladsgade på Amagerbro, hvor buketterne bliver bundet i hånden hver morgen.</p></div>
 <div class="about rv">
  <div class="tx"><div class="big">28+</div><h2>år på Holmbladsgade</h2><p>Blomsterhuset har ligget på Holmbladsgade på Amagerbro i over 28 år. Her bliver blomsterne bundet i hånden hver morgen, og du kan både få dem leveret og hente dem hos os.</p>
   <div class="facts"><div><b>3</b><span>leveringstidsrum</span></div><div><b>Næste dag</b><span>tidligste levering</span></div></div></div>
  <div class="ph">${im('butik',undefined,'decoding="async"')}</div>
 </div>
 <div class="visit rv"><div class="tx"><div class="eyebrow">Besøg os</div><h2>Holmbladsgade 11</h2><p class="adr">2300 København S</p>
  <a class="btn ink" href="${SHOP.href}">${PH}Ring ${SHOP.tel}</a>
  <dl class="hrs">${HRSH()}</dl>
  <a class="fd" href="${DIR}" target="_blank" rel="noopener">Find vej <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a></div>
  <div class="map">${MAPHOLD}</div></div>
 <div class="nhs"><a class="nexth rv" href="#/erhverv"><span><small>Erhverv</small><b>Blomster til virksomheder</b></span><span class="go3">Læs mere ${ARW}</span></a></div>
 </div>`;
 document.title='Om os | Blomsterhuset';
}
function erhvervPage(m){
 m.innerHTML=`<div class="wrap"><div class="phead"><div class="crumb"><a href="#/">Forside</a> / Erhverv</div><h1>Blomster til virksomheder</h1><p>Vi laver blomster til kontorer, butikker, restauranter og hoteller. Virksomheder kan betale med faktura.</p></div>
 <div class="steps">
  <div class="step rv"><div class="n">01</div><h3>Til kontoret og butikken</h3><p>Buketter og dekorationer til receptionen, mødelokalet eller butiksvinduet.</p></div>
  <div class="step rv" style="--d:.12s"><div class="n">02</div><h3>Gaver</h3><p>Buketter til medarbejdere, kunder og samarbejdspartnere ved jubilæer, fødselsdage og tak.</p></div>
  <div class="step rv" style="--d:.24s"><div class="n">03</div><h3>Arrangementer</h3><p>Blomster til åbninger, fester, konferencer og mindehøjtideligheder.</p></div>
 </div>
 <div class="faq rv" style="margin-top:48px;text-align:center"><div class="eyebrow">Kontakt</div><h2>Lad os tage en snak</h2><p style="color:var(--inkm);margin:0 auto 22px;max-width:32em">Ring til os, så finder vi en løsning, der passer til jer. Vi sender faktura.</p><a class="btn ink" href="${SHOP.href}">${PH}Ring ${SHOP.tel}</a></div>
 </div>`;
 document.title='Erhverv | Blomsterhuset';
}

/* ---------- order confirmation ---------- */
let LAST=null;
function takPage(m){
 let o=LAST;if(!o){try{o=JSON.parse(localStorage.getItem('bh-last')||'null')}catch(_){}}
 if(!o){home(m);return}
 if(o.parts){takMulti(m,o);return}
 const sl=o.slot?' mellem kl. '+o.slot.replace('-',' og '):'';
 m.innerHTML=`<div class="wrap"><div class="receipt">
  <div class="rok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
  <h1>Tak for din bestilling!</h1>
  <p class="rno">Dit ordrenummer er <b>${o.no}</b></p>
  <p class="rmail">Betalingen er godkendt, og vi har sendt en bekræftelse til <b>${esc(o.mail)}</b>.</p>
  <div class="rbox">
   <h2>Det har du bestilt</h2>
   ${o.items.map(i=>`<div class="rl"><span>${i.q} x ${esc(i.n)}${i.s?', '+esc(i.s):''}</span><b>${kr(i.p)}</b></div>`).join('')}
   <div class="rl"><span>${o.lev?'Levering'+(o.z?', zone '+o.z:''):'Afhentning i butikken'}</span><b>${kr(o.fee)}</b></div>
   <div class="rl rt"><span>I alt, betalt med MobilePay</span><b>${kr(o.sub+o.fee)}</b></div>
   <h2>${o.cer?'Til bisættelsen':o.lev?'Levering':'Afhentning'}</h2>
   <p>${o.lev?`${longDate(o.date)[0].toUpperCase()+longDate(o.date).slice(1)}${o.cer?', i god tid før bisættelsen kl. '+esc(o.cer.tid):sl}.`:`${longDate(o.date)[0].toUpperCase()+longDate(o.date).slice(1)} i butikken på Holmbladsgade 11. Vi har åbent ${HTXT}.`}</p>
   ${o.lev?`<p>Til ${esc(o.to)}</p>`:''}${o.cer?`<p>Afdøde: ${esc(o.cer.an)}</p>`:''}
   ${o.card?`<h2>Kort</h2><p>"${esc(o.card)}"</p>`:''}
  </div>
  <p class="rhelp">Har du spørgsmål til din bestilling, så ring til os på ${TEL}. Husk dit ordrenummer.</p>
  <div class="cta"><a class="btn ink" href="#/">Til forsiden ${ARW}</a><button class="btn ghost" type="button" id="prt">Udskriv</button></div>
  <p class="rproto">Prototype: Der bliver ikke sendt en mail. Ordren kan ses på admin-siden.</p>
 </div></div>`;
 $('#prt').onclick=()=>{try{print()}catch(_){}};
 document.title='Tak for din bestilling | Blomsterhuset';
}

/* ---------- weddings: a short form instead of the cart ---------- */
function bryllupPage(m){
 m.innerHTML=`<div class="wrap"><div class="phead"><div class="crumb"><a href="#/">Forside</a> / <a href="#/bryllup">Bryllup</a> / Book en snak</div><h1>Book en snak om jeres bryllup</h1><p>Skriv jeres navne, telefonnummer og datoen for brylluppet, så ringer vi til jer. Sammen finder vi blomster, farver og pris, der passer til jer. Det er helt uforpligtende.</p></div>
 <form class="panel wedf" id="wf" novalidate>
  <label class="l" for="wn">Jeres navne</label><input type="text" id="wn" name="wn" autocomplete="name" required>
  <div class="row2"><div><label class="l" for="wt">Telefonnummer</label><input type="tel" id="wt" name="wt" autocomplete="tel" required></div>
  <div><label class="l" for="wd">Dato for brylluppet</label><input type="date" id="wd" name="wd" required data-err="Skriv datoen for brylluppet"></div></div>
  <label class="l" for="wm">Skriv gerne til os, før vi ringer (valgfri)</label><textarea id="wm" name="wm" maxlength="600" placeholder="fx farver, kjolen, stemningen og hvor mange buketter I skal bruge"></textarea>
  <div class="ch"><input type="checkbox" id="wsms" name="wsms"><label for="wsms">Send mig en sms, før I ringer</label></div>
  <div class="errsum" id="werr" role="alert" hidden></div>
  <button class="btn ink" type="submit">Send ${ARW}</button>
  <p class="note2" style="margin-top:14px">I kan også ringe til os på ${TEL}.</p>
  <p class="note2">Vi bruger kun jeres oplysninger til at kontakte jer om brylluppet. Læs mere i vores <a href="#/privatliv" data-dlg="privat">privatlivspolitik</a>.</p>
 </form></div>`;
 const f=$('#wf');let tried=false;
 f.wd.min=ymd(addD(NOW(),1));
 const sync=()=>{f.wt.setCustomValidity(f.wt.value&&f.wt.value.replace(/\D/g,'').length<8?'Skriv et telefonnummer med 8 cifre':'');
  f.wd.setCustomValidity(f.wd.value&&f.wd.value<f.wd.min?'Vælg en dato frem i tiden':'')};
 const again=()=>{sync();if(tried)markForm(f,false,$('#werr'))};
 f.addEventListener('input',again);f.addEventListener('change',again);
 onSend(f,()=>{tried=true;sync();if(!markForm(f,true,$('#werr')))return;
  if(SERVER){const b=$('button.btn',f);b.disabled=true;
   api('weddings',{n:f.wn.value.trim(),t:f.wt.value.trim(),d:f.wd.value,m:f.wm.value.trim(),sms:f.wsms.checked}).then(r=>{b.disabled=false;if(r.ok)done();else wfail()}).catch(()=>{b.disabled=false;wfail()});return}
  dbLoad();DB.wed.unshift({id:'W-'+Date.now().toString(36),ts:new Date().toISOString(),n:f.wn.value.trim(),t:f.wt.value.trim(),d:f.wd.value,m:f.wm.value.trim(),sms:f.wsms.checked,st:'ny'});dbSave();done()});
 const wfail=()=>{const e=$('#werr');e.hidden=false;e.innerHTML=ICO_ERR+'<span>Beskeden blev ikke sendt. Prøv igen, eller ring til os på '+TEL+'.</span>'};
 const done=()=>{
  const n=esc(f.wn.value.trim()),wd=pYmd(f.wd.value);
  const how=`Vi ringer til jer på ${esc(f.wt.value.trim())} snarest og taler om jeres bryllup den ${wd.getDate()}. ${MON[wd.getMonth()]} ${wd.getFullYear()}.${f.wsms.checked?' Vi sender en sms, før vi ringer.':''}`;
  const box=document.createElement('div');box.className='panel wedf wedok';
  box.innerHTML=`<div class="rok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h2>Tak, ${n}!</h2><p>${how}</p>${SERVER?'':'<p class="rproto">Prototype: beskeden bliver ikke sendt endnu.</p>'}<a class="btn ink" href="#/bryllup">Se bryllupsbuketterne ${ARW}</a>`;
  f.replaceWith(box);box.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})};
 document.title='Book en snak om jeres bryllup | Blomsterhuset';
}

/* ---------- prototype database: lives in this browser only (the real one will be on a server) ---------- */

/* ---------- live site: the server keeps orders, wedding requests and settings (Cloudflare D1) ---------- */
const SRV={full:new Set(),pick:false,adm:false,checked:false,at:0,snap:null};
async function api(path,body){
 const o=body===undefined?{credentials:'same-origin'}:{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),credentials:'same-origin'};
 const r=await fetch('/api/'+path,o);let j=null;try{j=await r.json()}catch(_){}return {ok:r.ok,status:r.status,data:j||{}};
}
/* which days are fully booked (customers only get the answer, not the numbers) */
async function srvDays(){try{const r=await api('days');if(r.ok){SRV.full=new Set(r.data.full||[]);SRV.pick=!!r.data.pick;['#dcal','#acal'].forEach(s=>{const h=$(s);if(h&&h.redraw)h.redraw()})}}catch(_){}}
/* admin: fetch everything the admin pages show; remember a copy to see what changed later */
const snapOf=d=>JSON.stringify({o:d.orders.map(o=>[o.id,o.st,o.pay,o.prt||null]),c:d.caps,w:d.wed.map(w=>[w.id,w.st])});
async function srvAdmin(){
 const r=await api('admin/data');
 if(r.status==401){SRV.adm=false;DB=null;return false}
 if(!r.ok)throw new Error('data '+r.status);
 DB=r.data;SRV.adm=true;SRV.at=Date.now();SRV.snap=JSON.parse(snapOf(DB));return true;
}
/* send admin changes (status, refund, printed, day limits, wedding status) to the server */
let syncQ=Promise.resolve();
function srvSync(){
 if(!DB||!SRV.snap)return;
 const now=JSON.parse(snapOf(DB)),was=new Map(SRV.snap.o.map(x=>[x[0],x])),ch={orders:[],wed:[]};
 now.o.forEach(x=>{const w=was.get(x[0]);if(w&&(w[1]!==x[1]||w[2]!==x[2]||w[3]!==x[3]))ch.orders.push({id:x[0],st:x[1],pay:x[2],prt:x[3]})});
 if(JSON.stringify(now.c)!==JSON.stringify(SRV.snap.c))ch.caps=now.c;
 const ww=new Map(SRV.snap.w.map(x=>[x[0],x[1]]));now.w.forEach(x=>{if(ww.get(x[0])!==x[1])ch.wed.push({id:x[0],st:x[1]})});
 SRV.snap=now;
 if(!ch.orders.length&&!ch.wed.length&&!ch.caps)return;
 syncQ=syncQ.then(()=>api('admin/sync',ch)).then(r=>{if(!r.ok)srvWarn(r.status==401?'Du er blevet logget ud. Log ind igen.':'Ændringen blev ikke gemt. Prøv igen.')}).catch(()=>srvWarn('Ingen forbindelse. Ændringen blev ikke gemt.'));
}
function srvWarn(msg){let b=$('#srvw');if(!b){b=document.createElement('div');b.id='srvw';b.setAttribute('role','alert');document.body.appendChild(b)}
 b.innerHTML=ICO_ERR+'<span>'+esc(msg)+'</span><button type="button" onclick="location.reload()">Hent siden igen</button>';b.hidden=false}
if(SERVER){
 srvDays();
 /* new orders show up by themselves: fetch again every minute while an admin page is open and nobody is typing */
 setInterval(()=>{if(!SRV.adm||!curHash().startsWith('#/admin')||document.hidden||document.querySelector('dialog[open]'))return;
  const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;
  srvAdmin().then(ok=>{if(curHash().startsWith('#/admin'))admRe()}).catch(()=>{})},60000);
}
const DBK='bh-db-v1',MSGFULL='Dagen er desværre blevet fuldt booket. Vælg en anden dag, eller ring til os.';
let DB=null;
function dbSave(){if(SERVER){srvSync();return}try{localStorage.setItem(DBK,JSON.stringify(DB))}catch(_){}}
function dbLoad(){if(DB)return DB;if(SERVER)return DB={v:1,orders:[],seq:0,inv:0,caps:{def:10,pick:false,days:{},lab:{}},wed:[]};try{const d=JSON.parse(localStorage.getItem(DBK)||'null');if(d&&Array.isArray(d.orders)&&d.caps)DB=d}catch(_){}if(!DB){DB=seedDB();dbSave()}return DB}
const oTot=o=>o.items.reduce((a,b)=>a+b.p,0)+(o.fee||0);
const PEND_MIN=20;
const oLive=o=>o.pay=='paid'||(o.pay=='pending'&&Date.now()-Date.parse(o.ts)<PEND_MIN*6e4);
const payState=o=>o.pay=='pending'&&!oLive(o)?'expired':o.pay;
function capFor(v){const c=dbLoad().caps;return v in c.days?c.days[v]:c.def}
function bookedOn(v,ex){const d=dbLoad();return d.orders.filter(o=>o.date==v&&o.id!==ex&&oLive(o)&&(o.type!='afh'||d.caps.pick)).length}
const dayFull=(v,ex)=>SERVER&&!SRV.adm?SRV.full.has(v):bookedOn(v,ex)>=capFor(v);
const pickCounts=()=>SERVER&&!SRV.adm?SRV.pick:dbLoad().caps.pick;
function nextNo(){const d=dbLoad();d.seq=(d.seq||1000)+1;return 'BH-'+d.seq}
function nextInv(){const d=dbLoad();d.inv=(d.inv||0)+1;return NOW().getFullYear()+'-'+String(d.inv).padStart(4,'0')}
const prodByName=n=>P.some(p=>p.n==n);

/* made-up orders so the admin page can be tried (relative to today) */
function seedDB(){
 const r=rng(2300),pick=a=>a[Math.floor(r()*a.length)],t0=NOW(),now=Date.now();
 const FN=['Anne','Mette','Lone','Karen','Susanne','Hanne','Peter','Jens','Lars','Mads','Sofie','Ida','Emma','Freja','Ahmed','Fatima','Mikkel','Camilla','Birgitte','Henrik','Ole','Maja','Nanna','Jonas','Yasmin'];
 const LN=['Hansen','Jensen','Nielsen','Pedersen','Andersen','Larsen','Christensen','Rasmussen','Poulsen','Madsen','Kristensen','Olsen','Thomsen','Holm','Lund','Aydin','Ali','Berg'];
 const ST=[['Amagerbrogade',2300,'København S'],['Holmbladsgade',2300,'København S'],['Englandsvej',2300,'København S'],['Øresundsvej',2300,'København S'],['Lergravsvej',2300,'København S'],['Kastrupvej',2300,'København S'],['Tårnby Torv',2770,'Kastrup'],['Overgaden oven Vandet',1415,'København K'],['Strandgade',1401,'København K'],['Nørrebrogade',2200,'København N'],['Østerbrogade',2100,'København Ø'],['Vesterbrogade',1620,'København V'],['Gammel Kongevej',1850,'Frederiksberg C'],['Kongevejen',2791,'Dragør'],['Hvidovrevej',2650,'Hvidovre'],['Lyngbyvej',2800,'Kongens Lyngby']];
 const CH=[['Sundby Kirke','Amagerbrogade 140',2300,'København S'],['Hans Tausens Kirke','Ny Carlsberg Vej 2',1760,'København V'],['Christianskirken','Strandgade 1',1401,'København K'],['Bispebjerg Kapel','Frederiksborgvej 125',2400,'København NV'],['Sions Kirke','Østerbrogade 59',2100,'København Ø']];
 const CARDS=['Tillykke med dagen! Kærlig hilsen','Tak for alt, du er guld værd','Jeg elsker dig','God bedring, vi tænker på dig','Tillykke med den lille ny','Til verdens bedste mor','Tillykke med jubilæet'];
 const NOTES=['Ring på nederste klokke','Gården bag porten','Afleveres i receptionen','Hun er hjemme efter kl. 14','Ring ikke på, der sover en baby'];
 const BQ=P.filter(x=>x.c=='buketter'),FUN=P.filter(x=>x.c=='baare'),WED=P.filter(x=>x.c=='bryllup'),WINE=ADD.filter(a=>a.g=='vin');
 const ph=()=>String(20+Math.floor(r()*80))+String(Math.floor(r()*1e6)).padStart(6,'0');
 const orders=[];
 function mk(date,st,force){
  const typ=force||(r()<.2?'afh':r()<.1?'cer':'lev'),pr=typ=='cer'?pick(FUN):(r()<.05?pick(WED):pick(BQ));
  const fn=pick(FN),ln=pick(LN),rf=pick(FN),rl=pick(LN),band=typ=='cer'&&r()<.65;
  const items=[{n:pr.n,s:band?'Bånd: "'+pick(BANDT)+'", fra '+fn+' og '+pick(FN):'',q:1,p:pr.p+(band?BAND_P:0)}];
  if(r()<.15)items.push({n:'Håndskrevet kort',s:pick(['tillykke','tak','kærlighed']),q:1,p:35});
  if(typ!='cer'&&r()<.1){const w=pick(WINE);items.push({n:w.n,s:pick(['rød','hvid','bobler','rosé']),q:1,p:w.p})}
  let c=addD(pYmd(date),-(1+Math.floor(r()*4)));c.setHours(8+Math.floor(r()*14),Math.floor(r()*60));
  if(+c>now)c=new Date(now-(1+r()*30)*36e5);
  const o={ts:c.toISOString(),pay:'paid',paidAt:new Date(+c+9e4).toISOString(),st,type:typ,date,slot:'',sender:{n:fn+' '+ln,e:(fn+'.'+ln).toLowerCase()+'@mail.dk',t:ph()},rec:null,door:'',note:'',card:null,cer:null,items,fee:0,zone:null};
  if(typ=='lev'){const [sa,pc,by]=pick(ST),z=zone(pc);
   Object.assign(o,{slot:pick(['10-12','12-15','15-18']),rec:{n:rf+' '+rl,a:sa+' '+(1+Math.floor(r()*140)),e:pick(['st. tv','1. th','2. tv','3. mf','','4. th']),k:r()<.3?rl:'',pc:String(pc),by,typ:pick(['Bolig','Bolig','Bolig','Arbejdsplads','Hospital eller plejehjem']),t:ph(),unk:r()<.05},
    door:pick(['Stil den ved døren','Tag den med tilbage til butikken']),note:r()<.25?pick(NOTES):'',fee:z.p,zone:z.z})}
  if(typ=='cer'){const [kk,a,pc,by]=pick(CH),z=zone(pc);
   Object.assign(o,{rec:{n:'',a,e:'',k:'',pc:String(pc),by,typ:'Kirke eller kapel',t:'',unk:false},cer:{an:rf+' '+rl,kk,tid:pick(['10:00','10:30','11:00','12:00','13:00','13:30'])},fee:z.p,zone:z.z})}
  if(typ!='cer'&&r()<.6)o.card={t:pick(CARDS),name:r()<.7};
  orders.push(o);return o;
 }
 for(let i=40;i>=1;i--){const d=addD(t0,-i),n=d.getDay()==0?1+Math.floor(r()*2):2+Math.floor(r()*4);for(let j=0;j<n;j++){const o=mk(ymd(d),'');o.st=o.type=='afh'?'hentet':'leveret'}}
 ['leveret','leveret','ude','ude','bundet','bundet','ny','ny'].forEach(s=>{const o=mk(ymd(t0),s);if(o.type=='afh')o.st=s=='leveret'||s=='ude'?'hentet':s});
 [4,3,6,2,3,1,2,4,2,3].forEach((n,i)=>{for(let j=0;j<n;j++)mk(ymd(addD(t0,i+1)),'ny',i==2?'lev':null)});
 const f1=mk(ymd(addD(t0,1)),'ny','lev');f1.pay='failed';f1.paidAt=null;f1.ts=new Date(now-3*36e5).toISOString();
 const f2=mk(ymd(addD(t0,2)),'ny','lev');f2.pay='pending';f2.paidAt=null;f2.ts=new Date(now-26*36e5).toISOString();
 orders.sort((a,b)=>Date.parse(a.ts)-Date.parse(b.ts));
 let seq=1000,inv=0;const y=t0.getFullYear();
 orders.forEach(o=>{o.id='BH-'+(++seq);if(o.paidAt)o.inv=y+'-'+String(++inv).padStart(4,'0');if(o.inv&&o.st=='leveret')o.prt=new Date(Date.parse(o.paidAt)+36e5).toISOString()});
 const old=orders.find(o=>o.st=='leveret'&&o.type=='lev');if(old)old.pay='refunded';
 const caps={def:10,pick:false,days:{},lab:{}},d3=ymd(addD(t0,3));caps.days[d3]=6;caps.lab[d3]='Travl dag (eksempel)';
 holSorted().filter(h=>h.k=='valentinsdag'||h.k=='mors-dag').forEach(h=>{const v=ymd(h.dt);caps.days[v]=40;caps.lab[v]=h.n});
 const wed=[
  {id:'W-3',ts:new Date(now-5*36e5).toISOString(),n:'Line og Kasper',t:'28765432',d:ymd(addD(t0,190)),m:'Vi drømmer om hvide roser og eukalyptus. Vi skal bruge en brudebuket og tre buketter til brudepigerne.',sms:true,st:'ny'},
  {id:'W-2',ts:new Date(now-3*864e5).toISOString(),n:'Louise og Mikkel',t:'31415926',d:ymd(addD(t0,95)),m:'Gerne noget i bordeaux, ligesom jeres vinterbuket.',sms:false,st:'ringet'},
  {id:'W-1',ts:new Date(now-12*864e5).toISOString(),n:'Fatima og Jonas',t:'42424242',d:ymd(addD(t0,40)),m:'',sms:true,st:'aftalt'}];
 return {v:1,orders,seq,inv,caps,wed};
}

/* ---------- payment step (prototype). The real one sends the customer to MobilePay ---------- */
function paySim(amt,cb){
 const d=$('#psim');let done=false;
 d.innerHTML=`<p class="psp">Prototype</p><h3 id="pst">Godkend betalingen i MobilePay</h3>
 <p>I den rigtige version åbner MobilePay nu, og du godkender betalingen i appen. Her kan du prøve, hvad der sker bagefter.</p>
 <div class="psam"><span>Beløb</span><b>${kr(amt)}</b></div>
 <div class="dlb"><button type="button" class="btn cream" id="psok">Godkend betaling</button><button type="button" class="btn ghost" id="psno">Afvis betaling</button></div>
 <button type="button" class="lnk2" id="psx">Luk uden at betale</button>`;
 const fin=res=>{if(done)return;done=true;d.close();cb(res)};
 $('#psok').onclick=()=>fin('ok');$('#psno').onclick=()=>fin('no');$('#psx').onclick=()=>fin('x');
 d.onclose=()=>{if(!done){done=true;cb('x')}};
 d.showModal();
}

/* ---------- admin (prototype: code 1234, data in this browser) ---------- */
let ADMMEM=false,admDay=null,CED=null;
const ADMQ={q:'',f:'alle',fq:''};
/* prototype login. In the real version the name and code are checked on the server, never in the page */
const ADMU='tuski',ADMC='1234';
const admOk=()=>{if(SERVER)return SRV.adm;if(ADMMEM)return true;try{if(sessionStorage.getItem('bh-adm')=='1')return true}catch(_){}try{if(localStorage.getItem('bh-adm')=='1')return true}catch(_){}return false};
const admSet=(v,keep)=>{ADMMEM=v;try{v?sessionStorage.setItem('bh-adm','1'):sessionStorage.removeItem('bh-adm')}catch(_){}try{v&&keep?localStorage.setItem('bh-adm','1'):localStorage.removeItem('bh-adm')}catch(_){}};
const admRe=()=>{const y=scrollY;adminPage($('#m'),curHash().replace(/^#\/?/,''));scrollTo({top:y,behavior:'instant'})};
const ST_LEV=[['ny','Ny'],['bundet','Bundet'],['ude','Kørt ud'],['leveret','Leveret']],ST_AFH=[['ny','Ny'],['bundet','Bundet'],['hentet','Hentet']];
const steps=o=>o.type=='afh'?ST_AFH:ST_LEV;
const stName=o=>(steps(o).find(s=>s[0]==o.st)||['','?'])[1];
const nextSt=o=>{const s=steps(o),i=s.findIndex(x=>x[0]==o.st);return i>=0&&i<s.length-1?s[i+1]:null};
const PAYN={paid:'Betalt',pending:'Afventer betaling',failed:'Ikke gennemført',expired:'Udløbet',refunded:'Annulleret og refunderet'};
const kr2=n=>n.toLocaleString('da-DK',{minimumFractionDigits:2,maximumFractionDigits:2})+' kr.';
const dShort=v=>{const d=pYmd(v);return DAYS[(d.getDay()+6)%7]+' '+d.getDate()+'. '+MONS[d.getMonth()]};
const tShort=iso=>{if(!iso)return '';const d=new Date(iso);return d.getDate()+'. '+MONS[d.getMonth()]+' kl. '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const fmtT=t=>{const d=String(t||'').replace(/\D/g,'').slice(-8);return d.length==8?d.replace(/(\d\d)(?=\d)/g,'$1 '):String(t||'')};
const aTel=t=>t?`<a href="tel:+45${String(t).replace(/\D/g,'').slice(-8)}">${fmtT(t)}</a>`:'';
const oAddr=o=>o.rec?`${o.rec.a}${o.rec.e?', '+o.rec.e:''}, ${o.rec.pc} ${o.rec.by}`:'';
const XICO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const pill=o=>{const ps=payState(o);return ps=='paid'?`<i class="pill p-${o.st}">${stName(o)}</i>`:`<i class="pill p-${ps}">${PAYN[ps]}</i>`};
const who=o=>o.type=='afh'?'Hentes i butikken':o.type=='cer'?'Bisættelse: '+o.cer.an:o.rec.n;

function admLogin(m){
 let rem='';try{rem=localStorage.getItem('bh-adm-user')||''}catch(_){}
 m.innerHTML=`<div class="admw"><div class="alog"><div class="ilogo">BLOMSTERHUSET</div><h1>Admin</h1><p>Kun for butikken.</p>
 <form id="alf" novalidate>
  <label class="l" for="auser">Brugernavn</label><input type="text" id="auser" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="40" value="${esc(rem)}">
  <label class="l" for="apin">Kode</label><input type="password" id="apin" autocomplete="current-password" maxlength="40">
  <div class="ch"><input type="checkbox" id="arem"${rem?' checked':''}><label for="arem">Husk mig</label></div>
  <p class="err" id="ape" hidden>${ICO_ERR}<span id="apet">Forkert brugernavn eller kode. Prøv igen.</span></p>
  <button class="btn ink" type="submit">Log ind</button></form>
 ${SERVER?'':'<p class="note2">Prototype. Den rigtige side får et sikkert login.</p>'}<a class="lnk" href="#/">Tilbage til butikken</a></div></div>`;
 const u=$('#auser'),c=$('#apin'),r=$('#arem');
 (rem?c:u).focus({preventScroll:true});
 onSend($('#alf'),()=>{
  if(SERVER){const b=$('#alf button.btn'),bad=msg=>{$('#apet').textContent=msg;$('#ape').hidden=false;c.value='';(u.value.trim()?c:u).focus()};
   b.disabled=true;
   api('admin/login',{u:u.value.trim(),p:c.value,keep:r.checked}).then(x=>{
    if(x.ok){try{r.checked?localStorage.setItem('bh-adm-user',u.value.trim()):localStorage.removeItem('bh-adm-user')}catch(_){}
     return srvAdmin().then(()=>{SRV.checked=true;admRe()})}
    b.disabled=false;bad(x.status==429?'For mange forsøg. Vent et par minutter, og prøv igen.':x.status==503?'Adgangskoden er ikke sat op på serveren endnu.':'Forkert brugernavn eller kode. Prøv igen.')})
   .catch(()=>{b.disabled=false;bad('Ingen forbindelse. Prøv igen.')});return}
  if(u.value.trim().toLowerCase()==ADMU&&c.value==ADMC){
   try{r.checked?localStorage.setItem('bh-adm-user',u.value.trim()):localStorage.removeItem('bh-adm-user')}catch(_){}
   admSet(true,r.checked);admRe()}
  else{$('#ape').hidden=false;c.value='';(u.value.trim()?c:u).focus()}
 },true);
}
function admTabs(sec){const nw=DB.wed.filter(w=>w.st=='ny').length;
 return [['idag','I dag'],['ordrer','Ordrer'],['levering','Leveringer pr. dag'],['bryllup','Bryllup'],['fakturaer','Fakturaer']].map(([k,n])=>
  `<a href="#/admin${k=='idag'?'':'/'+k}" class="${sec==k||(k=='fakturaer'&&sec=='faktura')||(k=='idag'&&sec=='koreliste')?'on':''}">${n}${k=='bryllup'&&nw?`<i aria-label="${nw} nye">${nw}</i>`:''}</a>`).join('')}
function adminPage(m,h){
 if(SERVER&&!SRV.adm&&!SRV.checked){m.innerHTML='<div class="admw"><div class="alog"><p>Henter…</p></div></div>';
  srvAdmin().catch(()=>false).then(()=>{SRV.checked=true;if(curHash().replace(/^#\/?/,'').startsWith('admin'))admRe()});return}
 if(!admOk()){admLogin(m);return}
 dbLoad();const pp=h.split('/'),sec=pp[1]||'idag';
 const body=sec=='ordrer'?secOrders():sec=='levering'?secCaps():sec=='bryllup'?secWed():sec=='fakturaer'?secInv():sec=='faktura'?secInvoice(pp[2]):sec=='koreliste'?secDrive(pp[2]):secToday();
 m.innerHTML=`<div class="admw"><div class="ab noprint"><div class="abi"><a class="abn" href="#/admin"><b>BLOMSTERHUSET</b><span>Admin</span></a><div class="abr"><a href="#/">Til butikken</a><button type="button" data-act="logout">Log ud</button></div></div><nav class="atabs" aria-label="Admin">${admTabs(sec)}</nav></div><div class="aw">${body}</div></div>`;
 if(sec=='ordrer')drawOrders();if(sec=='fakturaer')drawInv();
 fitSheets();
}

/* today (or any day): the work list */
function ocard(o){
 const n=nextSt(o);
 const where=o.type=='afh'?`<p>Hentes af <b>${esc(o.sender.n)}</b>, ${aTel(o.sender.t)}</p>`
  :o.type=='cer'?`<p><b>Bisættelse kl. ${esc(o.cer.tid)}</b>, ${esc(o.cer.kk)}<br>${esc(oAddr(o))}<br>Afdøde: ${esc(o.cer.an)}</p>`
  :`<p><b>${esc(o.rec.n)}</b><br>${esc(oAddr(o))}<br>${o.rec.unk?'Telefon ukendt':aTel(o.rec.t)}</p><p class="small">Hvis ingen åbner: ${esc(o.door.toLowerCase())}${o.note?'<br>Note: '+esc(o.note):''}</p>`;
 return `<article class="oc st-${o.st}"><div class="och"><b>${o.id}</b>${pill(o)}</div>
 <ul class="oit">${o.items.map(i=>`<li><span><b>${i.q} x ${esc(i.n)}</b>${i.s?`<small>${esc(i.s)}</small>`:''}</span></li>`).join('')}</ul>
 ${o.card?`<p class="ocard">Kort: "${esc(o.card.t)}"${o.card.name?' (fra '+esc(o.sender.n)+')':''}</p>`:''}
 ${where}
 <div class="oca">${n?`<button type="button" class="btn ink sm" data-act="st" data-id="${o.id}">Marker som ${n[1].toLowerCase()}</button>`:'<span class="done">Færdig</span>'}<button type="button" class="lnk" data-act="open" data-id="${o.id}">Alle detaljer</button></div></article>`;
}
function topSold(){const from=ymd(addD(NOW(),-30)),c={};
 DB.orders.forEach(o=>{if(o.pay=='paid'&&o.date>=from)o.items.forEach(i=>{if(prodByName(i.n))c[i.n]=(c[i.n]||0)+i.q})});
 const top=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,5);
 return top.length?`<h2>Mest solgte de sidste 30 dage</h2><ol class="topsold">${top.map(([n,q])=>`<li><span>${esc(n)}</span><b>${q} stk.</b></li>`).join('')}</ol><p class="note2">Kan bruges til "Mest populære" på siden.</p>`:''}
function secToday(){
 const t=ymd(NOW()),v=admDay||t,d=pYmd(v),os=DB.orders.filter(o=>o.date==v&&o.pay=='paid');
 const lev=os.filter(o=>o.type!='afh'),afh=os.filter(o=>o.type=='afh'),cap=capFor(v),bk=bookedOn(v),total=os.reduce((a,o)=>a+oTot(o),0);
 const rel=v==t?'I dag':v==ymd(addD(NOW(),1))?'I morgen':v==ymd(addD(NOW(),-1))?'I går':DAYN[(d.getDay()+6)%7];
 const left=os.filter(o=>!['leveret','hentet'].includes(o.st)).length;
 const grp=(title,list)=>list.length?`<h2>${title} <small>${list.length}</small></h2><div class="ocs">${list.map(ocard).join('')}</div>`:'';
 const cer=lev.filter(o=>o.type=='cer').sort((a,b)=>a.cer.tid.localeCompare(b.cer.tid));
 return `<div class="adayh"><button type="button" class="wkn" data-act="day" data-d="-1" aria-label="Dagen før">${CHL}</button><div class="adt"><b>${rel}</b><span>${longDate(v)} ${d.getFullYear()}</span></div><button type="button" class="wkn" data-act="day" data-d="1" aria-label="Dagen efter">${CHR}</button>${v!=t?`<button type="button" class="lnk" data-act="day" data-d="0">Til i dag</button>`:''}</div>
 <div class="ast"><div><span>Ordrer</span><b>${os.length}</b><small>${left?left+' mangler':'Alle færdige'}</small></div>
 <div class="${bk>=cap?'full':''}"><span>${DB.caps.pick?'Ordrer i loftet':'Leveringer'}</span><b>${bk} <em>af ${cap}</em></b><i class="bar"><s style="width:${cap?Math.min(100,Math.round(bk/cap*100)):100}%"></s></i></div>
 <div><span>Afhentninger</span><b>${afh.length}</b></div><div><span>Beløb</span><b>${kr(total)}</b></div></div>
 <div class="aact noprint"><a class="btn ink sm" href="#/admin/koreliste/${v}">Print køreliste</a><a class="lnk" href="#/admin/levering">Skift loftet for dagen</a></div>
 ${os.length?grp('Bisættelser',cer)+['10-12','12-15','15-18'].map(s=>grp('Levering kl. '+s,lev.filter(o=>o.type=='lev'&&o.slot==s))).join('')+grp('Afhentning i butikken',afh):'<p class="aempty">Ingen ordrer denne dag.</p>'}
 ${v==t?topSold():''}`;
}

/* all orders */
function secOrders(){return `<h1>Ordrer</h1><div class="atool"><input type="search" id="aq" placeholder="Søg på navn, telefon, adresse eller ordrenummer" value="${esc(ADMQ.q)}" aria-label="Søg i ordrer">
 <select id="af" aria-label="Vis">${[['alle','Alle betalte'],['kommende','Kommende'],['tidligere','Tidligere'],['ikke','Ikke betalt'],['ann','Annulleret']].map(([k,n])=>`<option value="${k}"${ADMQ.f==k?' selected':''}>${n}</option>`).join('')}</select></div>
 <p class="acnt" id="acnt"></p><div id="ol"></div>`}
const orow=o=>`<button type="button" class="orow" data-act="open" data-id="${o.id}"><span class="c1">${dShort(o.date)}</span><span class="c2">${o.id}</span><span class="c3"><b>${esc(o.sender.n)}</b><small>${esc(who(o))}</small></span><span class="c4">${esc(o.items.map(i=>(i.q>1?i.q+' x ':'')+i.n).join(', '))}</span><span class="c5">${kr(oTot(o))}</span><span class="c6">${pill(o)}</span></button>`;
function drawOrders(){const el=$('#ol');if(!el)return;const t=ymd(NOW()),q=ADMQ.q.trim().toLowerCase(),qd=q.replace(/\s/g,'');
 let r=DB.orders.filter(o=>{const ps=payState(o);
  if(ADMQ.f=='ikke')return ps=='pending'||ps=='failed'||ps=='expired';if(ADMQ.f=='ann')return ps=='refunded';if(ps!='paid')return false;
  if(ADMQ.f=='kommende')return o.date>=t;if(ADMQ.f=='tidligere')return o.date<t;return true});
 if(q)r=r.filter(o=>{const s=[o.id,o.sender.n,o.sender.e,o.sender.t,o.rec&&o.rec.n,o.rec&&o.rec.a,o.rec&&o.rec.t,o.cer&&o.cer.an,o.cer&&o.cer.kk,o.items.map(i=>i.n).join(' ')].join(' ').toLowerCase();
  return s.includes(q)||(/^\d{4,}$/.test(qd)&&s.replace(/\s/g,'').includes(qd))});
 r.sort((a,b)=>ADMQ.f=='kommende'?a.date.localeCompare(b.date)||a.ts.localeCompare(b.ts):b.date.localeCompare(a.date)||b.ts.localeCompare(a.ts));
 $('#acnt').textContent=r.length+(r.length==1?' ordre':' ordrer')+(r.length>150?'. De første 150 vises.':'');
 el.innerHTML=r.length?`<div class="orow oh" aria-hidden="true"><span>Dag</span><span>Ordre</span><span>Kunde</span><span>Indhold</span><span>Beløb</span><span>Status</span></div>`+r.slice(0,150).map(orow).join(''):'<p class="aempty">Ingen ordrer fundet.</p>'}
/* live site: when the receipt e-mail went out, and a button to send it again */
const rcptHtml=o=>`<div class="rcpt"><p>${o.rcpt?`Kvittering sendt på e-mail ${tShort(o.rcpt)}.`:'Kvitteringen er ikke sendt på e-mail.'}</p><button type="button" class="lnk" data-act="rcpt" data-id="${o.id}">${o.rcpt?'Send kvittering igen':'Send kvittering'}</button><p class="rcm" id="rcm" role="status"></p></div>`;
function openOrder(id){const o=DB.orders.find(x=>x.id==id);if(!o)return;const d=$('#odl'),ps=payState(o);
 const sec=(h,b)=>`<section><h3>${h}</h3>${b}</section>`;
 const where=o.type=='afh'?`<p>Hentes i butikken ${longDate(o.date)}.</p>`
  :o.type=='cer'?`<p><b>Bisættelse ${longDate(o.date)} kl. ${esc(o.cer.tid)}</b><br>${esc(o.cer.kk)}, ${esc(oAddr(o))}<br>Afdøde: ${esc(o.cer.an)}</p>`
  :`<p><b>${longDate(o.date)}, kl. ${o.slot}</b></p><p>${esc(o.rec.n)}<br>${esc(oAddr(o))}${o.rec.k?'<br>Dørklokke: '+esc(o.rec.k):''}<br>${esc(o.rec.typ)}<br>${o.rec.unk?'Modtagerens nummer er ukendt':'Mobil: '+aTel(o.rec.t)}</p><p>Hvis ingen åbner: ${esc(o.door.toLowerCase())}${o.note?'<br>Besked til chaufføren: '+esc(o.note):''}</p>`;
 const sib=o.grpOf>1?DB.orders.filter(x=>x.grp==o.grp&&x.id!=o.id).sort((a,b)=>a.grpN-b.grpN):[];
 d.innerHTML=`<div class="odh"><div><small>Ordre${o.grpOf>1?` · buket ${o.grpN} af ${o.grpOf}`:''}</small><h2>${o.id}</h2></div><button type="button" class="dx2" data-act="close" aria-label="Luk">${XICO}</button></div><div class="odb">
 ${ps=='paid'?`<div class="steps2" role="group" aria-label="Status">${steps(o).map(([k,n])=>`<button type="button" data-act="set" data-id="${o.id}" data-st="${k}" aria-pressed="${o.st==k}">${n}</button>`).join('')}</div>`:`<p><i class="pill big p-${ps}">${PAYN[ps]}</i></p>`}
 ${sib.length?`<p class="ogrp">Samme kunde har bestilt ${o.grpOf} buketter til forskellige personer. De andre: ${sib.map(x=>`<button type="button" class="lnk" data-act="open" data-id="${x.id}">${x.id}</button>`).join(', ')}</p>`:''}
 ${sec('Indhold',`<ul class="oit">${o.items.map(i=>`<li><span><b>${i.q} x ${esc(i.n)}</b>${i.s?`<small>${esc(i.s)}</small>`:''}</span><b>${kr(i.p)}</b></li>`).join('')}${o.type!='afh'?`<li><span>Levering${o.zone?', zone '+o.zone:''}</span><b>${kr(o.fee)}</b></li>`:''}<li class="otot"><span>I alt</span><b>${kr(oTot(o))}</b></li></ul>`)}
 ${o.card?sec('Kort',`<p>"${esc(o.card.t)}"${o.card.name?`<br><small>Med afsenderens navn: ${esc(o.sender.n)}</small>`:''}</p>`):''}
 ${sec(o.type=='afh'?'Afhentning':o.type=='cer'?'Bisættelse':'Levering',where)}
 ${sec('Kunde',`<p>${esc(o.sender.n)}<br>${aTel(o.sender.t)}<br><a href="mailto:${esc(o.sender.e)}">${esc(o.sender.e)}</a></p>`)}
 ${sec('Betaling',`<p>${ps=='paid'?`Betalt med MobilePay ${tShort(o.paidAt)}.`:ps=='refunded'?'Annulleret og refunderet.':ps=='failed'?'Kunden afviste betalingen. Ordren er ikke gyldig.':ps=='expired'?'Kunden gennemførte aldrig betalingen. Ordren er ikke gyldig.':'Venter på, at kunden godkender i MobilePay.'}<br><small>Bestilt ${tShort(o.ts)}</small></p>${o.inv?`<div class="oact"><a class="btn ink sm" href="#/admin/faktura/${o.inv}">Vis faktura ${o.inv}</a><button type="button" class="btn ghost sm" data-act="iprint" data-inv="${o.inv}">Print</button></div>`:''}${SERVER&&ps=='paid'?rcptHtml(o):''}`)}
 ${ps=='paid'?`<div class="danger"><button type="button" class="lnk red" data-act="ref1">Annuller ordren og refunder</button><div id="ref2" hidden><p>Pengene bliver sendt tilbage til kunden i MobilePay. Er du sikker?</p><button type="button" class="btn sm redb" data-act="ref2" data-id="${o.id}">Ja, annuller og refunder</button></div></div>`:''}
 </div>`;
 if(!d.open)d.showModal();
}

/* delivery limit per day */
function secCaps(){const c=DB.caps,t0=NOW(),today=ymd(t0),rows=[];
 for(let i=0;i<21;i++){const v=ymd(addD(t0,i)),cap=capFor(v),bk=bookedOn(v),sp=v in c.days,full=bk>=cap,lab=c.lab[v]||'';
  rows.push(`<div class="cr${full?' full':''}"><div class="cd"><b>${i==0?'I dag':i==1?'I morgen':dShort(v)}</b>${i<2?`<small>${dShort(v)}</small>`:''}${lab?`<i>${esc(lab)}</i>`:''}</div>
  <div class="cb"><i class="bar"><s style="width:${cap?Math.min(100,Math.round(bk/cap*100)):100}%"></s></i><span>${bk} af ${cap}${full?' <b>Fuldt booket</b>':''}</span></div>
  <div class="ca">${CED==v?`<input type="number" id="cei" min="0" max="500" value="${cap}" aria-label="Loft for ${dShort(v)}"><button type="button" class="btn ink sm" data-act="csave" data-v="${v}">Gem</button><button type="button" class="lnk" data-act="ccancel">Fortryd</button>`
   :`<button type="button" class="lnk" data-act="cedit" data-v="${v}">Ændr loft</button>${full?'':`<button type="button" class="lnk" data-act="cclose" data-v="${v}">Luk for flere</button>`}${sp?`<button type="button" class="lnk" data-act="cdel" data-v="${v}">Brug standard</button>`:''}`}</div></div>`)}
 const sps=Object.keys(c.days).filter(v=>v>=today).sort();
 const j=new Date(t0.getFullYear(),11,24),chips=holSorted().filter(h=>{const y=h.dt.getFullYear();return +h.s(y)==+h.e(y)}).map(h=>[ymd(h.dt),h.n]).concat([[ymd(j<t0?new Date(t0.getFullYear()+1,11,24):j),'Juleaften']]).sort((a,b)=>a[0].localeCompare(b[0]));
 return `<h1>Leveringer pr. dag</h1><p class="alead">Bestem hvor mange leveringer I kan nå. Når en dag er fuld, kan kunderne ikke vælge den, og der står "Fuldt" i kalenderen på siden.</p>
 <section class="abox"><h2>Standard for alle dage</h2><div class="capset"><button type="button" class="wkn" data-act="cdef" data-d="-1" aria-label="En mindre">−</button><b id="cdv">${c.def}</b><button type="button" class="wkn" data-act="cdef" data-d="1" aria-label="En mere">+</button><span>leveringer pr. dag</span></div>
 <div class="ch"><input type="checkbox" id="cpk"${c.pick?' checked':''}><label for="cpk">Tæl også afhentninger i butikken med</label></div></section>
 <section class="abox"><h2>De næste 3 uger</h2><div class="crs">${rows.join('')}</div></section>
 <section class="abox"><h2>Særlige dage</h2><p class="note2">Dage med sit eget loft, fx Mors dag. De følger ikke standarden.</p>
 ${sps.length?`<div class="sds">${sps.map(v=>`<div class="sd"><span><b>${dShort(v)} ${pYmd(v).getFullYear()}</b>${c.lab[v]?' · '+esc(c.lab[v]):''}</span><span>Loft: <b>${c.days[v]}</b></span><button type="button" class="lnk" data-act="cdel" data-v="${v}">Fjern</button></div>`).join('')}</div>`:'<p class="aempty">Ingen særlige dage.</p>'}
 <h3>Tilføj en særlig dag</h3><div class="hchips">${chips.map(([v,n])=>`<button type="button" data-act="chip" data-v="${v}" data-l="${esc(n)}">${esc(n)}, ${dShort(v)}</button>`).join('')}</div>
 <div class="sdf"><label>Dato<input type="date" id="sdd" min="${today}"></label><label>Antal leveringer<input type="number" id="sdn" min="0" max="500" value="${c.def*2}"></label><label>Navn (valgfrit)<input type="text" id="sdl" maxlength="40" placeholder="fx Mors dag"></label><button type="button" class="btn ink sm" data-act="cadd">Tilføj</button></div>
 <p class="err" id="sde" hidden>${ICO_ERR}<span>Vælg en dato og skriv et antal</span></p></section>
 ${SERVER?'':`<section class="abox"><h2>Demo-data</h2><p class="note2">Ordrerne her er opdigtede, så I kan prøve siden. De bliver gemt i denne browser.</p><button type="button" class="lnk" data-act="reset1">Nulstil demo-data</button><span id="rs2" hidden><button type="button" class="btn sm redb" data-act="reset2">Ja, nulstil</button></span></section>`}`;
}

/* wedding requests */
const WST=[['ny','Ny'],['ringet','Ringet op'],['aftalt','Aftale lavet'],['slut','Afsluttet']];
function secWed(){const ws=DB.wed.slice().sort((a,b)=>(a.st=='ny'?0:1)-(b.st=='ny'?0:1)||b.ts.localeCompare(a.ts));
 return `<h1>Bryllup</h1><p class="alead">Forespørgsler fra "Book en snak". Ring til dem, og skift status, når I har talt sammen.</p>
 ${ws.length?`<div class="ocs">${ws.map(w=>{const d=w.d?pYmd(w.d):null,dg=String(w.t).replace(/\D/g,'').slice(-8);
  return `<article class="oc wc st-${w.st}"><div class="och"><b>${esc(w.n)}</b>${w.sms?'<i class="pill p-sms">Vil have en sms før opkald</i>':''}</div>
  <p>${aTel(w.t)}${w.sms?` · <a href="sms:+45${dg}">Send sms</a>`:''}</p>${d?`<p>Bryllup: <b>${longDate(w.d)} ${d.getFullYear()}</b></p>`:''}${w.m?`<p class="msg">"${esc(w.m)}"</p>`:''}
  <p class="small">Modtaget ${tShort(w.ts)}</p><label class="wsl">Status <select class="wst" data-id="${w.id}">${WST.map(([k,n])=>`<option value="${k}"${w.st==k?' selected':''}>${n}</option>`).join('')}</select></label></article>`}).join('')}</div>`:'<p class="aempty">Ingen forespørgsler endnu.</p>'}`}

/* invoices (draft layout until the real one is ready) */
function secInv(){return `<h1>Fakturaer</h1><p class="alead">Der bliver lavet en faktura, hver gang en betaling er godkendt. Tryk på Print for at printe den. Et grønt hak viser, at fakturaen er printet. Det er et udkast, og det rigtige design kommer senere.</p>
 <div class="atool"><input type="search" id="fq" placeholder="Søg på fakturanr., ordrenr. eller navn" value="${esc(ADMQ.fq)}" aria-label="Søg i fakturaer"></div><div id="il"></div>`}
function drawInv(){const el=$('#il');if(!el)return;const q=ADMQ.fq.trim().toLowerCase();
 const r=DB.orders.filter(o=>o.inv&&(!q||[o.inv,o.id,o.sender.n].join(' ').toLowerCase().includes(q))).sort((a,b)=>b.inv.localeCompare(a.inv));
 el.innerHTML=r.length?r.slice(0,150).map(o=>`<div class="irw"><a class="orow irow" href="#/admin/faktura/${o.inv}"><span class="c1">${o.inv}</span><span class="c2">${o.id}</span><span class="c3"><b>${esc(o.sender.n)}</b><small>${tShort(o.paidAt)}</small></span><span class="c5">${kr(oTot(o))}</span><span class="c6">${payState(o)=='refunded'?'<i class="pill p-refunded">Refunderet</i>':'<i class="pill p-leveret">Betalt</i>'}</span></a><div class="ipr">${prtMark(o)}<button type="button" class="btn ink sm" data-act="iprint" data-inv="${o.inv}" aria-label="Print faktura ${o.inv}">Print</button></div></div>`).join(''):'<p class="aempty">Ingen fakturaer fundet.</p>'}
/* The order sheet the shop prints: laid out like the Euroflorist sheet they know, with the two slips at the bottom
   that go with the bouquet. It is also the shop's copy of the invoice. One sheet per order (and per delivery). */
const SPRIG2=(w,h,c='')=>`<svg class="${c}" viewBox="0 0 22 32" width="${w}" height="${h}" aria-hidden="true"><g fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path stroke="#1d7357" d="M11 31C10 22 12 12 11 1"/><path stroke="#1d7357" d="M11 25C6 24 3 20 3 16c5 0 8 3 8 9z"/><path stroke="#b07a3f" d="M11 19c5-1 8-5 8-9-5 0-8 3-8 9z"/><path stroke="#1d7357" d="M11 12C7 11 5 8 5 4c4 0 6 3 6 8z"/></g></svg>`;
const WDAY=['Søndag','Mandag','Tirsdag','Onsdag','Torsdag','Fredag','Lørdag'];
const dmy=v=>{if(!v)return '';const s=v.length>10?ymd(new Date(v)):v,[y,mo,d]=s.split('-');return `${d}-${mo}-${y}`};
const dkk=n=>n.toLocaleString('da-DK',{minimumFractionDigits:2,maximumFractionDigits:2})+' DKK';
function sheetDoc(o){
 const afh=o.type=='afh',cer=o.type=='cer',rec=o.rec||{},when=`${WDAY[pYmd(o.date).getDay()]} ${dmy(o.date)}`;
 const time=cer?'Før kl. '+o.cer.tid:afh?'Hele dagen':o.slot||'-';
 const isB=i=>P.some(p=>p.n==i.n),bq=o.items.filter(isB),nb=bq.reduce((a,i)=>a+i.q,0),one=nb==1?P.find(p=>p.n==bq[0].n):null;
 const flowers=bq.reduce((a,i)=>a+i.p,0),tot=oTot(o),extra=tot-flowers-(o.fee||0);
 const kv=rows=>`<dl class="os-kv">${rows.map(([k,v])=>`<dt>${k}:</dt><dd>${esc(v||'')}</dd>`).join('')}</dl>`;
 const recRows=afh?[['Navn','Afhentes i butikken'],['Adresse',''],['Postnummer',''],['By',''],['Dørklokke',''],['Telefon','']]
  :[['Navn',cer?o.cer.kk:rec.n],['Adresse',rec.a?rec.a+(rec.e?', '+rec.e:''):''],['Postnummer',rec.pc],['By',(rec.by||'').toUpperCase()],['Dørklokke',rec.k],['Telefon',rec.unk?'':fmtT(rec.t)]];
 const rem=[];
 if(payState(o)=='refunded')rem.push(['Annulleret','Ordren er annulleret, og beløbet er refunderet.']);
 if(o.grpOf>1)rem.push(['Samme bestilling',`buket ${o.grpN} af ${o.grpOf} (${o.grp})`]);
 if(cer)rem.push(['Afdøde',o.cer.an],['Bisættelse',`${o.cer.kk}, kl. ${o.cer.tid}`]);
 bq.forEach(i=>{const b=(i.s||'').match(/^Bånd: (.*)$/);if(b)rem.push(['Bånd',b[1]])});
 if(o.card)rem.push(['Kort',`"${o.card.t}"${o.card.name?` (fra ${o.sender.n})`:''}`]);
 if(o.door)rem.push(['Hvis ingen åbner',o.door]);
 if(o.note)rem.push(['Til buddet',o.note]);
 const slip=()=>`<div class="os-slip"><h5>${when}&nbsp; - &nbsp;Ordrenummer:<br>${o.id}</h5>
  ${kv([['Navn',recRows[0][1]],['Adresse',recRows[1][1]],['Postnummer',recRows[2][1]],['By',recRows[3][1]],['Telefon',recRows[5][1]],['Leveringsalternativer',o.door||'-'],['Fra','Blomsterhuset'],['Telefon','32 54 30 64']])}
  <div class="os-mark">${SPRIG2(23,34)}<span>BLOMSTERHUSET</span></div></div>`;
 return `<section class="os">
 <div class="os-top"><div>${afh?'Afhentningsdag':'Leveringsdag'}: ${when}</div><div class="c">Tidspunkt: ${esc(time)}</div><div class="r">Ordrenummer:<br>${o.id}</div></div>
 <div class="os-heads"><span>Bestilt af</span><span>Modtager</span></div><hr>
 <div class="os-who"><div>${kv([['Navn',o.sender.n],['Telefon',fmtT(o.sender.t)],['E-mail',o.sender.e],['Bestilt',dmy(o.ts)],['Fakturanr.',o.inv],['Betalt',o.paidAt?'MobilePay, '+dmy(o.paidAt):'']])}</div><div>${kv(recRows)}</div></div>
 <div class="os-mid"><div class="os-prod"><div>
   <div class="lab">Produkt: ${one?esc(one.n):nb+' buketter'}</div>
   <p>${one?esc(one.d||one.s):esc(bq.map(i=>i.q+' x '+i.n).join(', '))+'. Se buketterne i admin.'}</p></div>
  <div class="os-img${one?'':' empty'}">${one?`<img src="${IMG[one.im[0]]}" alt="">`:'Flere buketter<br>Se dem i admin'}</div></div>
  <div class="os-rem"><h3>Særlige bemærkninger</h3>${rem.map(([k,v])=>`<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join('')}</div></div>
 <div class="os-lines"><table><colgroup><col><col style="width:16mm"><col style="width:28mm"></colgroup>
  <thead><tr><th>Produkt</th><th class="n">Antal</th><th class="n">Pris</th></tr></thead>
  <tbody>${o.items.map(i=>`<tr><td>${esc(i.n)}${i.s?`<small>${esc(i.s)}</small>`:''}</td><td class="n">${i.q}</td><td class="n">${dkk(i.p)}</td></tr>`).join('')}</tbody></table>
  <div class="os-sum"><h4>Ordreværdi</h4><div><span>Blomsterværdi:</span><span>${dkk(flowers)}</span></div><div><span>Tillægsprodukter:</span><span>${dkk(extra)}</span></div>
   <div><span>${afh?'Afhentning':'Levering'+(o.zone?' (zone '+o.zone+')':'')}:</span><span>${dkk(o.fee||0)}</span></div>
   <div class="tot"><span>Total:</span><span>${dkk(tot)}</span></div><div class="vat"><span>Heraf moms (25 %):</span><span>${dkk(tot*.2)}</span></div></div></div>
 <div class="os-slips">${afh?'':slip()+slip()}</div>
 <div class="os-bottom">${SPRIG2(57,83,'os-big')}<div class="os-foot"><b>Blomsterhuset</b> · Holmbladsgade 11 · 2300 København S · Tlf. 32 54 30 64 · CVR-nr. 20795700<br>Fakturaen er også din kvittering. Spørgsmål om ordren: ring til os på 32 54 30 64.</div></div>
 </section>`;
}
/* one A4 page always: long texts or many lines make the text a little smaller; if that is not enough, the last
   lines are left out with a note to see the order in admin (needs about 15 lines in one order) */
function fitSheet(os){if(!os)return;const z=os.style.zoom;os.style.zoom='';os.style.fontSize='';let fs=9.6;
 const over=()=>os.scrollHeight>os.clientHeight+1;
 while(over()&&fs>6.8){fs=Math.round((fs-.4)*10)/10;os.style.fontSize=fs+'pt'}
 const tb=os.querySelector('.os-lines tbody'),rows=tb?[...tb.rows]:[];let hid=0;
 while(over()&&rows.length>3){rows.pop().remove();hid++;let n=tb.querySelector('.os-more');
  if(!n){n=tb.insertRow();n.className='os-more';n.innerHTML='<td colspan="3"></td>'}tb.appendChild(n);n.cells[0].textContent=`+ ${hid} linje${hid>1?'r':''} mere. Se hele ordren i admin.`}
 os.style.zoom=z}
/* the sheet is A4; on a screen it is shrunk to fit the column */
function fitSheets(){$$('.oswrap').forEach(w=>{const s=w.querySelector('.os');if(s){fitSheet(s);s.style.zoom=Math.min(1,w.clientWidth/794)}})}
addEventListener('resize',fitSheets);
function invDoc(o){
 const pd=new Date(o.paidAt),pds=pd.getDate()+'. '+MON[pd.getMonth()]+' '+pd.getFullYear(),tot=oTot(o),yr=pYmd(o.date).getFullYear();
 const rows=o.items.map(i=>`<tr><td>${esc(i.n)}${i.s?`<small>${esc(i.s)}</small>`:''}</td><td class="n">${i.q}</td><td class="n">${kr2(i.p/i.q)}</td><td class="n">${kr2(i.p)}</td></tr>`).join('')
  +(o.type!='afh'?`<tr><td>Levering${o.zone?', zone '+o.zone:''}</td><td class="n">1</td><td class="n">${kr2(o.fee)}</td><td class="n">${kr2(o.fee)}</td></tr>`:'');
 const to=o.type=='afh'?`Afhentning i butikken<br>${longDate(o.date)} ${yr}`:o.type=='cer'?`${esc(o.cer.kk)}<br>${esc(oAddr(o))}<br>Bisættelse ${longDate(o.date)} ${yr} kl. ${esc(o.cer.tid)}`:`${esc(o.rec.n)}<br>${esc(oAddr(o))}<br>${longDate(o.date)} ${yr}, kl. ${o.slot}`;
 return `<article class="inv"><div class="wm" aria-hidden="true">UDKAST</div>
 <div class="ihd"><div><div class="ilogo">BLOMSTERHUSET</div><p>Holmbladsgade 11<br>2300 København S<br>Tlf. 32 54 30 64<br>CVR-nr.: 20795700</p></div>
 <div class="ihr"><h1>Faktura</h1><dl><div><dt>Fakturanr.</dt><dd>${o.inv}</dd></div><div><dt>Fakturadato</dt><dd>${pds}</dd></div><div><dt>Ordrenr.</dt><dd>${o.id}</dd></div></dl></div></div>
 <div class="iad"><div><h3>Kunde</h3><p>${esc(o.sender.n)}<br>${esc(o.sender.e)}<br>${fmtT(o.sender.t)}</p></div><div><h3>${o.type=='afh'?'Afhentning':'Leveres til'}</h3><p>${to}</p></div></div>
 <div class="itw"><table class="itab"><thead><tr><th>Beskrivelse</th><th class="n">Antal</th><th class="n">Stk.pris</th><th class="n">Beløb</th></tr></thead><tbody>${rows}</tbody></table></div>
 <div class="isum"><div class="it"><span>I alt</span><b>${kr2(tot)}</b></div><div><span>Heraf moms (25 %)</span><span>${kr2(tot*.2)}</span></div></div>
 <p class="ipaid">${payState(o)=='refunded'?'Ordren er annulleret, og beløbet er refunderet.':`Betalt med MobilePay den ${pds}.`}</p>
 <div class="ift">Tak for din bestilling. Har du spørgsmål, så ring til os på 32 54 30 64.</div></article>`;
}
/* printed or not: a green check with the time it was printed */
const ICO_PRT='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M7 12.5l3.2 3.2L17 9"/></svg>';
const prtMark=(o,long)=>o.prt?`<span class="prok" title="Printet ${tShort(o.prt)}"><span class="vh">Printet ${tShort(o.prt)}</span>${ICO_PRT}<span aria-hidden="true">${long?'Printet '+tShort(o.prt):'Printet'}</span></span>`:'<span class="prno" aria-hidden="true"></span>';
function secInvoice(no){const o=DB.orders.find(x=>x.inv==no);if(!o)return '<p class="aempty">Fakturaen findes ikke.</p>';
 return `<div class="invt noprint"><a class="lnk" href="#/admin/fakturaer">Tilbage til fakturaer</a><div class="ipr">${prtMark(o,true)}${o.prt?`<button type="button" class="lnk sm" data-act="iunprt" data-inv="${o.inv}">Fjern hak</button>`:''}<button type="button" class="btn ink sm" data-act="iprint" data-inv="${o.inv}">Print</button></div></div>
 <div class="oswrap">${sheetDoc(o)}</div>`;
}
/* print one invoice: it is put in its own box, the rest of the page is hidden while printing */
function printInv(no){const o=dbLoad().orders.find(x=>x.inv==no);if(!o)return;
 o.prt=new Date().toISOString();dbSave();admRe();
 let b=$('#pinv');if(!b){b=document.createElement('div');b.id='pinv';document.body.appendChild(b)}
 b.innerHTML=sheetDoc(o);
 // measure it on screen (out of sight), so it fits one page
 b.style.cssText='display:block;position:absolute;left:-10000px;top:0';fitSheet(b.querySelector('.os'));b.style.cssText='';
 document.body.classList.add('pinv-on');
 // wait for the bouquet photo, so it is on the paper
 const im=[...b.querySelectorAll('img')];
 Promise.all(im.map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,1500)}))).then(()=>{try{print()}catch(_){}});
}
addEventListener('afterprint',()=>{document.body.classList.remove('pinv-on');const b=$('#pinv');if(b)b.innerHTML=''});

/* driving list for the driver */
function secDrive(v){v=/^\d{4}-\d\d-\d\d$/.test(v||'')?v:ymd(NOW());
 const key=o=>o.type=='cer'?o.cer.tid:o.slot,os=DB.orders.filter(o=>o.date==v&&o.pay=='paid'&&o.type!='afh').sort((a,b)=>key(a).localeCompare(key(b)));
 const bq=o=>o.items.filter(i=>prodByName(i.n)),ex=o=>o.items.filter(i=>!prodByName(i.n));
 return `<div class="invt noprint"><a class="lnk" href="#/admin">Tilbage</a><button type="button" class="btn ink sm" data-act="print">Udskriv</button></div>
 <h1 class="dh1">Køreliste, ${longDate(v)} ${pYmd(v).getFullYear()}</h1><p class="alead">${os.length} ${os.length==1?'levering':'leveringer'}</p>
 ${os.length?`<div class="itw"><table class="dtab"><thead><tr><th>Tid</th><th>Modtager og adresse</th><th>Telefon</th><th>Buket</th><th>Note</th><th>Leveret</th></tr></thead><tbody>${os.map(o=>`<tr>
 <td><b>${o.type=='cer'?'Kl. '+esc(o.cer.tid):o.slot}</b><small>${o.id}</small></td>
 <td>${o.type=='cer'?`<b>${esc(o.cer.kk)}</b><br>${esc(oAddr(o))}<small>Bisættelse. Afdøde: ${esc(o.cer.an)}</small>`:`<b>${esc(o.rec.n)}</b><br>${esc(oAddr(o))}${o.rec.k?'<small>Dørklokke: '+esc(o.rec.k)+'</small>':''}`}</td>
 <td>${o.type=='cer'?'':o.rec.unk?'Ukendt':fmtT(o.rec.t)}<small>Kunde: ${fmtT(o.sender.t)}</small></td>
 <td>${esc(bq(o).map(i=>(i.q>1?i.q+' x ':'')+i.n).join(', '))}${ex(o).length?`<small>+ ${esc(ex(o).map(i=>i.n).join(', '))}</small>`:''}</td>
 <td>${o.type=='cer'?'Lever i god tid før bisættelsen':esc(o.door)}${o.note?'<small>'+esc(o.note)+'</small>':''}</td><td class="box"></td></tr>`).join('')}</tbody></table></div>`:'<p class="aempty">Ingen leveringer denne dag.</p>'}`;
}

/* admin clicks, changes and typing (bound once) */
document.addEventListener('click',e=>{
 if(e.target.closest&&e.target.closest('#odl a[href^="#/"],#odl a[href^="/"]')){$('#odl').close();return}
 const b=e.target.closest&&e.target.closest('[data-act]');if(!b||!b.closest('.admw,#odl'))return;
 dbLoad();const a=b.dataset.act,v=b.dataset.v,o=b.dataset.id&&DB.orders.find(x=>x.id==b.dataset.id);
 if(a=='st'&&o){const n=nextSt(o);if(n){o.st=n[0];dbSave();admRe()}}
 else if(a=='set'&&o){o.st=b.dataset.st;dbSave();admRe();openOrder(o.id)}
 else if(a=='open')openOrder(b.dataset.id);
 else if(a=='close')$('#odl').close();
 else if(a=='ref1'){b.hidden=true;$('#ref2').hidden=false}
 else if(a=='rcpt'&&o&&SERVER){const m=$('#rcm');b.disabled=true;m.textContent='Sender...';
  api('admin/orders/'+o.id+'/receipt',{}).then(r=>{b.disabled=false;
   if(r.ok){o.rcpt=r.data.at;openOrder(o.id);$('#rcm').textContent='Kvitteringen er sendt til '+o.sender.e+'.';return}
   m.textContent=r.status==401?'Du er blevet logget ud. Log ind igen.':r.status==503?'E-mail er ikke slået til endnu.':'Kvitteringen kunne ikke sendes. Prøv igen om lidt.'})
  .catch(()=>{b.disabled=false;m.textContent='Ingen forbindelse. Prøv igen.'})}
 else if(a=='ref2'&&o){o.pay='refunded';dbSave();admRe();openOrder(o.id)}
 else if(a=='day'){admDay=b.dataset.d=='0'?null:ymd(addD(pYmd(admDay||ymd(NOW())),+b.dataset.d));if(admDay==ymd(NOW()))admDay=null;admRe()}
 else if(a=='print'){try{print()}catch(_){}}
 else if(a=='iprint')printInv(b.dataset.inv)
 else if(a=='iunprt'){const o=DB.orders.find(x=>x.inv==b.dataset.inv);if(o){delete o.prt;dbSave();admRe()}}
 else if(a=='logout'){if(SERVER){api('admin/logout',{}).catch(()=>{});SRV.adm=false;SRV.checked=true;DB=null;go('#/admin');return}admSet(false,false);go('#/admin')}
 else if(a=='cdef'){DB.caps.def=Math.max(0,Math.min(200,DB.caps.def+ +b.dataset.d));dbSave();admRe()}
 else if(a=='cedit'){CED=v;admRe();const i=$('#cei');if(i){i.focus();i.select()}}
 else if(a=='ccancel'){CED=null;admRe()}
 else if(a=='csave'){const n=parseInt($('#cei').value,10);if(n>=0){DB.caps.days[v]=Math.min(500,n);if(DB.caps.lab[v]=='Lukket for flere ordrer')delete DB.caps.lab[v]}CED=null;dbSave();admRe()}
 else if(a=='cclose'){DB.caps.days[v]=bookedOn(v);DB.caps.lab[v]='Lukket for flere ordrer';dbSave();admRe()}
 else if(a=='cdel'){delete DB.caps.days[v];delete DB.caps.lab[v];dbSave();admRe()}
 else if(a=='chip'){$('#sdd').value=v;$('#sdl').value=b.dataset.l;$('#sdn').focus();$('#sdn').select()}
 else if(a=='cadd'){const d=$('#sdd').value,n=parseInt($('#sdn').value,10);if(!d||!(n>=0)){$('#sde').hidden=false;return}
  DB.caps.days[d]=Math.min(500,n);const l=$('#sdl').value.trim();if(l)DB.caps.lab[d]=l;else delete DB.caps.lab[d];dbSave();admRe()}
 else if(a=='reset1'){b.hidden=true;$('#rs2').hidden=false}
 else if(a=='reset2'){DB=seedDB();dbSave();admDay=null;admRe()}
});
document.addEventListener('change',e=>{const x=e.target;if(!x.closest||!x.closest('.admw'))return;dbLoad();
 if(x.id=='cpk'){DB.caps.pick=x.checked;dbSave();admRe()}
 else if(x.classList.contains('wst')){const w=DB.wed.find(y=>y.id==x.dataset.id);if(w){w.st=x.value;dbSave();admRe()}}
 else if(x.id=='af'){ADMQ.f=x.value;drawOrders()}
});
document.addEventListener('input',e=>{const x=e.target;if(x.id=='aq'){ADMQ.q=x.value;drawOrders()}else if(x.id=='fq'){ADMQ.fq=x.value;drawInv()}});
$('#odl').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
$('#lgl').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});

/* ---------- terms and privacy (drafts: yellow parts must be filled in or decided by the shop) ---------- */
const TODO=s=>`<mark class="todo">${s}</mark>`;
const LEGAL_UPD='30. december 2026';
const LEGALS={
 handel:{n:'Handelsbetingelser',r:'handelsbetingelser',b:()=>`
 <h2>1. Hvem er vi</h2>
 <p>Blomsterhuset<br>Holmbladsgade 11, 2300 København S<br>Telefon: ${TEL}<br>E-mail: ${TODO('tilføjes')}<br>CVR-nr.: 20795700</p>
 <h2>2. Sådan bestiller du</h2>
 <p>Du kan bestille uden at oprette en konto. Aftalen er indgået, når du har godkendt betalingen i MobilePay. Du får en ordrebekræftelse på e-mail. Tjek, at oplysningerne er rigtige, og ring til os, hvis der er en fejl.</p>
 <h2>3. Priser</h2>
 <p>Alle priser er i danske kroner og med 25 % moms. Levering koster:</p>
 <ul><li>50 kr. i zone 1: Amager og Christianshavn</li><li>75 kr. i zone 2: Dragør og resten af København og Frederiksberg</li><li>105 kr. i zone 3: uden for København</li></ul>
 <p>Afhentning i butikken er gratis. Du ser den samlede pris, før du betaler.</p>
 <h2>4. Betaling</h2>
 <p>Du betaler med MobilePay. Når du godkender betalingen, bliver beløbet reserveret på din konto. Pengene bliver først trukket, når buketten bliver sendt afsted eller er klar til at blive hentet. Vi ser aldrig dine kortoplysninger.</p>
 <h2>5. Levering</h2>
 <p>Bestil senest dagen før. Du vælger selv dag og tidsrum: <span class="nb">10-12</span>, <span class="nb">12-15</span> eller <span class="nb">15-18</span>. Skal det gå hurtigere, så ring til os, så ser vi, om vi kan nå det.</p>
 <p>Vi ringer altid på. Hvis ingen åbner, gør vi det, du har valgt: Vi stiller buketten forsvarligt ved døren, eller vi tager den med tilbage til butikken, hvor den kan hentes. Når buketten er stillet ved døren, er den modtagerens ansvar.</p>
 <p>Er adressen eller modtagerens telefonnummer forkert eller ukendt, kan vi ikke love, at leveringen lykkes. En ny levering koster ${TODO('beløb tilføjes')}.</p>
 <p>Blomster til en bisættelse eller begravelse leverer vi i kirken eller kapellet i god tid før ceremonien.</p>
 <p>På dage med mange bestillinger, fx Mors dag, kan vi lukke for flere bestillinger. Så står der "Fuldt" i kalenderen.</p>
 <h2>6. Afhentning</h2>
 <p>Du henter buketten i butikken på den dag, du har valgt, i vores åbningstid: ${HTXT}.</p>
 <h2>7. Om blomsterne</h2>
 <p>Alle buketter bliver bundet i hånden. Billederne viser eksempler. Blomster skifter med årstiden, så din buket kan se lidt anderledes ud. Mangler vi en blomst, bruger vi en anden i samme farve og stil og til mindst samme værdi.</p>
 <p>Vaserne på billederne følger ikke med.</p>
 <h2>8. Fortrydelsesret</h2>
 <p>Der er ikke fortrydelsesret på friske blomster, fordi de hurtigt bliver dårlige. Der er heller ikke fortrydelsesret på ting, der er lavet efter dine ønsker, fx et kort med din hilsen eller et sørgebånd med tekst (forbrugeraftaleloven § 18, stk. 2, nr. 3 og 4).</p>
 <p>For vin har du 14 dages fortrydelsesret fra den dag, vinen er leveret, hvis flasken ikke er åbnet. ${TODO('Hvordan vin returneres, og hvem der betaler for det, skal besluttes.')}</p>
 <h2>9. Afbestilling</h2>
 <p>Afbestilling skal ske over telefonen. Ringer du senest dagen før levering eller afhentning, får du pengene tilbage. Ringer du senere, kan vi ikke garantere, at du får pengene tilbage. For brudebuketter er fristen 2 dage før.</p>
 <h2>10. Hvis der er noget galt</h2>
 <p>Er du eller modtageren ikke tilfreds med buketten, så kontakt os samme dag, gerne med et billede. Så finder vi en løsning, fx en ny buket eller pengene tilbage. Du har altid reklamationsret efter købeloven.</p>
 <h2>11. Vin</h2>
 <p>Vi sælger kun vin til personer, der er fyldt 18 år.</p>
 <h2>12. Dine oplysninger</h2>
 <p>Læs, hvordan vi passer på dine oplysninger, i vores <a href="#/privatliv">privatlivspolitik</a>.</p>
 <h2>13. Klager</h2>
 <p>Har du en klage, så kontakt os først. Finder vi ikke en løsning sammen, kan du klage til Nævnenes Hus, Toldboden 2, 8800 Viborg, <a href="https://naevneneshus.dk" target="_blank" rel="noopener">naevneneshus.dk</a>.</p>`},
 privat:{n:'Privatlivspolitik',r:'privatliv',b:()=>`
 <p class="lead2">Her kan du læse, hvilke oplysninger vi gemmer, hvorfor, og hvor længe. Kort sagt: Vi bruger kun dine oplysninger til at binde, levere og betale for din buket. Vi sælger dem aldrig, og vi sender ikke reklamer.</p>
 <h2>1. Hvem har ansvaret for dine oplysninger</h2>
 <p>Blomsterhuset, Holmbladsgade 11, 2300 København S. Telefon: ${TEL}. E-mail: ${TODO('tilføjes')}. CVR-nr.: 20795700</p>
 <h2>2. Hvilke oplysninger vi gemmer</h2>
 <ul><li><b>Om dig:</b> navn, e-mail og telefonnummer.</li>
 <li><b>Om modtageren:</b> navn, adresse, telefonnummer og evt. navnet på dørklokken.</li>
 <li><b>Ved en bisættelse:</b> afdødes navn, kirke eller kapel og tidspunktet.</li>
 <li><b>Din hilsen:</b> teksten på kortet og på sørgebåndet.</li>
 <li><b>Ved bryllup:</b> jeres navne, telefonnummer, bryllupsdato og jeres besked.</li></ul>
 <p>Vi får ikke dine kortoplysninger. Betalingen sker hos MobilePay.</p>
 <h2>3. Hvorfor vi gemmer dem</h2>
 <ul><li>For at kunne binde, levere og tage betaling for din bestilling og sende dig en bekræftelse. Det er nødvendigt for at opfylde vores aftale med dig (GDPR artikel 6, stk. 1, litra b).</li>
 <li>Modtagerens oplysninger bruger vi kun til at levere buketten. Det er vores legitime interesse (litra f).</li>
 <li>Fakturaer skal vi gemme efter bogføringsloven (litra c).</li>
 <li>Oplysninger fra bryllupsformularen bruger vi kun til at kontakte jer om brylluppet (litra b).</li></ul>
 <h2>4. Hvem får dine oplysninger</h2>
 <ul><li>MobilePay, som står for betalingen.</li>
 <li>Det firma, der driver vores hjemmeside og database (Cloudflare). De må kun bruge oplysningerne på vores vegne.</li> <li>Det firma, der sender vores kvitteringer på e-mail (Resend). De må kun bruge oplysningerne på vores vegne.</li>
 <li>Den, der kører buketten ud, ser modtagerens navn, adresse og telefonnummer.</li></ul>
 <p>Vi sælger aldrig dine oplysninger og giver dem ikke videre til reklame.</p>
 <h2>5. Hvor længe vi gemmer dem</h2>
 <ul><li><b>Ordrer og fakturaer:</b> 5 år fra udgangen af det regnskabsår, de hører til. Det kræver bogføringsloven.</li>
 <li><b>Modtagerens navn, adresse og telefonnummer og teksten på kort og bånd:</b> slettes 12 måneder efter leveringen.</li>
 <li><b>Bryllupsforespørgsler:</b> slettes 12 måneder efter brylluppet, eller tidligere, hvis I ikke bestiller hos os.</li></ul>
 <h2>6. Dine rettigheder</h2>
 <p>Du har ret til at se de oplysninger, vi har om dig, og til at få dem rettet eller slettet. Du kan også gøre indsigelse eller bede os om at begrænse, hvordan vi bruger dem, og du kan få dine oplysninger udleveret. Ring eller skriv til os. Oplysninger, som bogføringsloven kræver, at vi gemmer, kan vi dog først slette, når tiden er gået.</p>
 <h2>7. Klage</h2>
 <p>Er du utilfreds med, hvordan vi bruger dine oplysninger, så kontakt os først. Så finder vi en løsning sammen.</p>
 <h2>8. Cookies</h2>
 <p>Vi bruger ikke cookies til statistik eller reklame. Siden gemmer kun din kurv i din egen browser, så den ikke forsvinder, hvis du lukker siden. Kortet over butikken kommer fra Google Maps og bliver først hentet, når du trykker på "Vis kort". Derfor spørger vi ikke om lov til cookies.</p>`}
};
function legalHTML(k,inDlg){const L=LEGALS[k];
 return `<p class="ldraft">Udkast. Gul tekst skal udfyldes eller besluttes af butikken. Lad en jurist eller revisor læse det igennem, før siden går i luften.</p>${L.b()}<p class="lupd">Senest opdateret ${LEGAL_UPD}.</p>`}
function legalPage(m,k){const L=LEGALS[k];
 m.innerHTML=`<div class="wrap"><div class="phead"><div class="crumb"><a href="#/">Forside</a> / ${L.n}</div><h1>${L.n}</h1></div><article class="legal-t">${legalHTML(k)}</article></div>`;
 document.title=L.n+' | Blomsterhuset';
}
function openLegal(k){const d=$('#lgl'),L=LEGALS[k];
 d.innerHTML=`<div class="odh"><h2 id="lglt">${L.n}</h2><button type="button" class="dx2" aria-label="Luk">${XICO}</button></div><div class="legal-t ldl">${legalHTML(k)}</div>`;
 $('.dx2',d).onclick=()=>d.close();
 /* links inside the dialog that lead to another page: close first */
 $$('a[href^="#/"],a[href^="/"]',d).forEach(a=>a.addEventListener('click',()=>d.close()));
 d.showModal();d.scrollTop=0;
}

/* ---------- language: Danish page, English on request ----------
   Every Danish text the shop shows is looked up in EN (exact text) or ENR (patterns with numbers and dates).
   Anything not found stays Danish. The admin pages are not translated. */
let LANG='da';try{if(localStorage.getItem('bh-lang')=='en')LANG='en'}catch(_){}
const EN=/*EN<*/{"Hovedmenu":"Main menu","Menu":"Menu","Luk":"Close","Blomsterhuset, forside":"Blomsterhuset, home page","Ring til butikken på 32 54 30 64":"Call the shop on 32 54 30 64","Mest populære":"Most popular","Buketter":"Bouquets","Sæson":"Seasons","Højtider":"Holidays","Bryllup":"Wedding","Bårebuketter":"Funeral flowers","Gaver og kort":"Gifts and cards","Gaver":"Gifts","Om os":"About us","Erhverv":"Business","Kurv":"Basket","Din kurv":"Your basket","Forside":"Home","Kontakt":"Contact","Hjælp":"Help","Udvalg":"Shop","Spørgsmål":"Questions","Åbningstider":"Opening hours","Mandag-fredag":"Monday-Friday","Lørdag":"Saturday","Søndag":"Sunday","Besøg os":"Visit us","Find vej":"Get directions","Vis kort":"Show map","Kortet hentes fra Google Maps.":"The map is loaded from Google Maps.","Kort over Blomsterhuset, Holmbladsgade 11":"Map of Blomsterhuset, Holmbladsgade 11","Kom forbi og se alle blomsterne. Her kan du også hente din buket.":"Drop by and see all the flowers. You can also pick up your bouquet here.","Admin for butikken":"Shop admin","Blomsterhuset, Holmbladsgade 11, 2300 København S. CVR-nr. 20795700. Prototype.":"Blomsterhuset, Holmbladsgade 11, 2300 København S. CVR no. 20795700. Prototype.","Blomsterhuset, Holmbladsgade 11, 2300 København S. Telefon:":"Blomsterhuset, Holmbladsgade 11, 2300 København S. Phone:","Denne side er en prototype og modtager ikke ordrer endnu.":"This site is a prototype and does not take orders yet.","Prototype":"Prototype","Ring 32 54 30 64":"Call 32 54 30 64","Ring til os på":"Call us on","Ring til os":"Call us","Åbent mandag-fredag 9:30-18:30, lørdag 10:00-18:00 og søndag 10:00-17:00.":"Open Monday-Friday 9:30-18:30, Saturday 10:00-18:00 and Sunday 10:00-17:00.","· Ring":"· Call","Levering fra i morgen":"Delivery from tomorrow",", du vælger selv tidsrummet":", you choose the time slot","Afhentning i butikken,":"Pickup in the shop,","Amagerbro ·":"Amagerbro ·","Håndbundne buketter":"Hand-tied bouquets","Blomsterhuset | Buketter fra Holmbladsgade, Amagerbro":"Blomsterhuset | Bouquets from Holmbladsgade, Amagerbro","Kurv og kasse":"Basket and checkout","Kasse":"Checkout","Luk menuen":"Close the menu","Tema":"Theme","Lys":"Light","Mørk":"Dark","Skift til lyst tema":"Switch to light theme","Skift til mørkt tema":"Switch to dark theme","Ofte stillede spørgsmål":"Frequently asked questions","Alle buketter":"All bouquets","Mest populære buketter":"Most popular bouquets","Mest populære lige nu":"Most popular right now","Populære":"Popular","Se alle populære":"See all popular","Se alle buketter":"See all bouquets","Find den rigtige buket":"Find the right bouquet","De buketter, flest vælger hos os. Bundet i hånden på Holmbladsgade og leveret fra i morgen.":"The bouquets most people choose with us. Made by hand on Holmbladsgade and delivered from tomorrow.","Friske buketter, bundet i hånden. Til fødselsdag, tak og kærlighed.":"Fresh bouquets, made by hand. For birthdays, thank-yous and love.","Til fødselsdag, tak og kærlighed.":"For birthdays, thank-yous and love.","Buketter til":"Bouquets for","Månedens buket":"Bouquet of the month","Kærlighed":"Love","Kærlighedsbuketter":"Love bouquets","Romantiske buketter med roser til kæresten, konen eller hende, du holder af. Hele året, ikke kun til Valentinsdag.":"Romantic bouquets with roses for your girlfriend, your wife or the one you care about. All year round, not just for Valentine's Day.","Fødselsdag":"Birthday","Fødselsdagsbuketter":"Birthday bouquets","Buketter til fødselsdagen, med eller uden flag. Bestil i dag, så leverer vi i morgen.":"Birthday bouquets, with or without flags. Order today and we'll deliver tomorrow.","Tillykke":"Congratulations","Tillykke-buketter":"Congratulations bouquets","Til jubilæum, nyt job, nyt hjem og alle de andre store dage.":"For anniversaries, a new job, a new home and all the other big days.","Sig tak":"Say thank you","Tak":"Thank you","Buketter til at sige tak":"Bouquets to say thank you","Sig tak til en kollega, en nabo eller en god ven med en frisk buket.":"Say thank you to a colleague, a neighbour or a good friend with a fresh bouquet.","God bedring":"Get well","God bedring-buketter":"Get well bouquets","En hilsen til en, der er syg eller på hospitalet. Vi kan levere til hospitaler og plejehjem.":"A greeting for someone who is ill or in hospital. We can deliver to hospitals and care homes.","Ny baby":"New baby","Buketter til den nye baby":"Bouquets for the new baby","Lyse og rolige buketter til de nye forældre.":"Light, calm bouquets for the new parents.","Under 350 kr.":"Under 350 kr.","Buketter under 350 kr.":"Bouquets under 350 kr.","Smukke buketter til en mindre pris.":"Beautiful bouquets for a smaller price.","Forår":"Spring","Forårsbuketter":"Spring bouquets","Lyse og friske blomster, når foråret kommer.":"Bright, fresh flowers as spring arrives.","Sommer":"Summer","Sommerbuketter":"Summer bouquets","Lette sommerbuketter i lyse farver.":"Light summer bouquets in bright colours.","Efterår":"Autumn","Efterårsbuketter":"Autumn bouquets","Vinter":"Winter","Vinterbuketter":"Winter bouquets","Gran, kogler og dybrøde roser til den kolde tid.":"Spruce, cones and deep red roses for the cold season.","Dybe, varme farver til de mørke måneder.":"Deep, warm colours for the dark months.","Blomster efter årstiden. Vælg en årstid.":"Flowers for the season. Choose a season.","Buketter til årets højtider. Den næste højtid står først.":"Bouquets for the holidays of the year. The next holiday comes first.","Årets højtider":"Holidays of the year","Næste højtid":"Next holiday","Lige nu":"Right now","Nu":"Now","Valentinsdag":"Valentine's Day","Kærlighedsbuketter og romantiske roser til Valentinsdag den 14. februar. Du kan bestille dem hele året.":"Love bouquets and romantic roses for Valentine's Day on 14 February. You can order them all year round.","Kvindernes kampdag":"International Women's Day","Blomster til kvinderne i dit liv den 8. marts.":"Flowers for the women in your life on 8 March.","Påske":"Easter","Lyse og friske buketter til påskebordet og påskefrokosten.":"Bright, fresh bouquets for the Easter table and Easter lunch.","Konfirmation":"Confirmation","Buketter til konfirmanden og til festbordet. Konfirmationerne ligger i april og maj.":"Bouquets for the confirmand and the party table. Confirmations take place in April and May.","April og maj":"April and May","Mors dag":"Mother's Day","Sig tak til mor med en smuk buket. Mors dag er anden søndag i maj.":"Say thank you to Mum with a beautiful bouquet. Mother's Day is the second Sunday in May.","Studenter":"Graduation","Festlige buketter til den nye student, gerne med flag.":"Festive bouquets for the new graduate, ideally with flags.","Juni":"June","Allehelgen":"All Saints' Day","Hjerter og dekorationer til graven, når vi mindes vores kære den første søndag i november.":"Hearts and arrangements for the grave, when we remember our loved ones on the first Sunday in November.","Jul og nytår":"Christmas and New Year","Buketter og dekorationer med gran, kogler og dybrøde roser til jul og nytår.":"Bouquets and arrangements with spruce, cones and deep red roses for Christmas and New Year.","December":"December","Her kommer snart buketter. Ring gerne til os på":"Bouquets are coming here soon. Feel free to call us on","Se buketterne":"See the bouquets","Se mere":"See more","Se også":"See also","Se udvalget":"See the range","Flere buketter":"More bouquets","Læs mere":"Read more","Blomster med duft af":"Flowers with the scent of","morgen":"morning","Friske buketter, bundet i hånden tidligt om morgenen hos Blomsterhuset på Holmbladsgade. Få dem leveret fra i morgen, eller hent dem hos os.":"Fresh bouquets, made by hand early in the morning at Blomsterhuset on Holmbladsgade. Have them delivered from tomorrow, or pick them up from us.","Bundet tidligt om morgenen":"Made early in the morning","leveringstidsrum":"delivery time slots","Næste dag":"Next day","tidligste levering":"earliest delivery","Sådan bestiller du":"How to order","Vælg din buket":"Choose your bouquet","Find en buket i udvalget. Du skal ikke oprette en konto.":"Find a bouquet in our range. You don't need to create an account.","Fortæl os hvor og hvornår":"Tell us where and when","Levering fra næste dag i tidsrummene":"Delivery from the next day in the time slots","eller":"or",". Eller hent den hos os.":". Or pick it up from us.","Godkend nemt i appen":"Approve easily in the app","Godkend i appen, så binder vi buketten.":"Approve in the app and we'll make the bouquet.","Til jeres dag":"For your day","Brudebuketter og buketter til brudepigerne. Fortæl os om jeres dag, farver og stemning, så sammensætter vi blomsterne sammen med jer.":"Bridal bouquets and bouquets for the bridesmaids. Tell us about your day, colours and mood, and we'll put the flowers together with you.","Brudebuketter og buketter til brudepigerne.":"Bridal bouquets and bouquets for the bridesmaids.","Blomster til jeres dag. Brudebuketter og buketter til brudepigerne.":"Flowers for your day. Bridal bouquets and bouquets for the bridesmaids.","Se bryllupsbuketterne":"See the wedding bouquets","Book en snak":"Book a chat","Blomster til det sidste farvel. Bårebuketter, hjerter og gravdekorationer, bundet med omtanke.":"Flowers for the last goodbye. Funeral bouquets, hearts and grave arrangements, made with care.","Bårebuketter, hjerter og gravdekorationer, bundet med omtanke.":"Funeral bouquets, hearts and grave arrangements, made with care.","Blomster til en bisættelse eller begravelse leverer vi i kirken eller kapellet i god tid før ceremonien.":"We deliver flowers for a funeral or burial to the church or chapel in good time before the ceremony.","Se hjertet":"See the heart","år på Holmbladsgade":"years on Holmbladsgade","Blomsterhuset har ligget på Holmbladsgade på Amagerbro i over 28 år. Her bliver blomsterne bundet i hånden hver morgen, og du kan både få dem leveret og hente dem hos os.":"Blomsterhuset has been on Holmbladsgade in Amagerbro for more than 28 years. The flowers are made into bouquets by hand every morning, and you can have them delivered or pick them up from us.","Se alle spørgsmål":"See all questions","Blomsterhuset udefra: hjørnebutik med grøn markise med telefonnummeret og blomster og planter på fortovet":"Blomsterhuset from outside: a corner shop with a green awning showing the phone number, and flowers and plants on the pavement","Om Blomsterhuset":"About Blomsterhuset","En blomsterbutik på Holmbladsgade på Amagerbro, hvor buketterne bliver bundet i hånden hver morgen.":"A flower shop on Holmbladsgade in Amagerbro, where the bouquets are made by hand every morning.","Blomster til virksomheder":"Flowers for businesses","Vi laver blomster til kontorer, butikker, restauranter og hoteller. Virksomheder kan betale med faktura.":"We make flowers for offices, shops, restaurants and hotels. Businesses can pay by invoice.","Til kontoret og butikken":"For the office and the shop","Buketter og dekorationer til receptionen, mødelokalet eller butiksvinduet.":"Bouquets and arrangements for the reception, the meeting room or the shop window.","Buketter til medarbejdere, kunder og samarbejdspartnere ved jubilæer, fødselsdage og tak.":"Bouquets for employees, customers and partners for anniversaries, birthdays and thank-yous.","Arrangementer":"Events","Blomster til åbninger, fester, konferencer og mindehøjtideligheder.":"Flowers for openings, parties, conferences and memorial events.","Lad os tage en snak":"Let's have a chat","Ring til os, så finder vi en løsning, der passer til jer. Vi sender faktura.":"Call us and we'll find a solution that suits you. We send an invoice.","Hvid morgen":"White morning","Roser og liljer":"Roses and lilies","Bordeaux og blå":"Burgundy and blue","Brudebuket, bordeaux og blå":"Bridal bouquet, burgundy and blue","Brudebuket, hvid":"Bridal bouquet, white","Brudebuket, rød og hvid":"Bridal bouquet, red and white","Brudebuket, vinterhvid":"Bridal bouquet, winter white","Brudepigebuket":"Bridesmaid bouquet","Bårebuket":"Funeral bouquet","Bårebuket, rosa og hvid":"Funeral bouquet, pink and white","Fødselsdagsbuket med flag":"Birthday bouquet with flags","Gravdekoration med gran":"Grave arrangement with spruce","Hjerte af hvide roser":"Heart of white roses","Hjerte af mos":"Moss heart","Hvide tulipaner og roser":"White tulips and roses","Kaskadebuket, røde roser":"Cascade bouquet, red roses","Kærlighedsbuket, rød og hvid":"Love bouquet, red and white","Lilla og creme":"Lilac and cream","Orange solskin":"Orange sunshine","Orkidé og kogler":"Orchid and cones","Pastel":"Pastel","Rosa fest":"Pink party","Røde roser og anemoner":"Red roses and anemones","Sol og himmel":"Sun and sky","Åbent hjerte, rød og hvid":"Open heart, red and white","Gule roser, hvide liljer, blå ridderspore og lilla asters.":"Yellow roses, white lilies, blue delphinium and purple asters.","Et åbent hjerte af røde og hvide roser, nelliker og fint grønt.":"An open heart of red and white roses, carnations and delicate greenery.","Bordeaux georginer, hvide lisianthus og blå mandstro.":"Burgundy dahlias, white lisianthus and blue eryngium.","Mørke georginer, hvide lisianthus og blå mandstro.":"Dark dahlias, white lisianthus and blue eryngium.","Hvide roser med brudeslør og eukalyptus.":"White roses with gypsophila and eucalyptus.","Hvide roser med eukalyptus og et blankt satinbånd.":"White roses with eucalyptus and a shiny satin ribbon.","Rund brudebuket af røde og cremefarvede roser.":"Round bridal bouquet of red and cream roses.","Hvide amaryllis, bordeaux krysantemum, ferskenfarvede nelliker og fyr.":"White amaryllis, burgundy chrysanthemums, peach carnations and pine.","Mindre buket i samme stil som brudebuketten.":"Smaller bouquet in the same style as the bridal bouquet.","Pink roser og hvide liljer i en rolig, høj buket.":"Pink roses and white lilies in a calm, tall bouquet.","Pink roser, hvide liljer og løvemund i en høj buket.":"Pink roses, white lilies and snapdragons in a tall bouquet.","Roser i kobber og bordeaux med gran, bær og små Dannebrogsflag.":"Copper and burgundy roses with spruce, berries and small Danish flags.","Gran, dybrøde roser, grankogler og tørrede strå.":"Spruce, deep red roses, pine cones and dried grasses.","Et stort hjerte af hvide og cremefarvede roser med fint grønt.":"A large heart of white and cream roses with delicate greenery.","Mørkerøde roser, hvide kalla og brudeslør på et hjerte af mos.":"Dark red roses, white calla lilies and gypsophila on a heart of moss.","Hvide roser, fyldte tulipaner og hvid løvemund. Rent og lyst.":"White roses, double tulips and white snapdragons. Clean and bright.","Dybrøde roser, der løber ud i en lang kaskade af brudeslør.":"Deep red roses flowing into a long cascade of gypsophila.","Røde og cremefarvede roser med brudeslør. Romantisk og klassisk.":"Red and cream roses with gypsophila. Romantic and classic.","Cremefarvede og lilla roser med vibeæg, julerose og bregne.":"Cream and lilac roses with fritillaries, Christmas rose and fern.","Orange og ferskenfarvede roser med gyldenris, blå mandstro og løvemund.":"Orange and peach roses with goldenrod, blue eryngium and snapdragons.","Rosa orkidéer, lilla roser, røde nelliker og små grankogler.":"Pink orchids, lilac roses, red carnations and small pine cones.","Lyserøde, lilla og ferskenfarvede roser med levkøj og alstroemeria.":"Pink, lilac and peach roses with stocks and alstroemeria.","Lyserøde roser, bordeaux krysantemum og røde nelliker i rosa papir.":"Pink roses, burgundy chrysanthemums and red carnations in pink paper.","Røde roser, lilla anemoner og bordeaux krysantemum med eukalyptus.":"Red roses, purple anemones and burgundy chrysanthemums with eucalyptus.","Dybe bordeauxfarver mod hvidt og blåt. De mørke georginer giver buketten tyngde, de hvide lisianthus gør den blød, og den blå mandstro giver et køligt, næsten skovagtigt udtryk. Bundet i hånden med eukalyptus og et blødt silkebånd.":"Deep burgundy against white and blue. The dark dahlias give the bouquet weight, the white lisianthus soften it, and the blue eryngium adds a cool, almost woodland feel. Made by hand with eucalyptus and a soft silk ribbon.","En blød og naturlig brudebuket af hvide roser, brudeslør og eukalyptus. Spørg os, hvis du ønsker andre farver eller bånd.":"A soft and natural bridal bouquet of white roses, gypsophila and eucalyptus. Ask us if you would like other colours or ribbons.","En blød og romantisk buket i lilla og creme. Cremefarvede og lilla roser står sammen med ternede vibeæg og dybrøde juleroser, og bregne og sølvblade giver den et let og naturligt udtryk.":"A soft and romantic bouquet in lilac and cream. Cream and lilac roses stand together with chequered fritillaries and deep red Christmas roses, while fern and silver leaves give it a light, natural look.","En blød og romantisk buket i pastelfarver. Roser i lyserød, lilla og fersken står sammen med duftende lilla levkøj, lyserød alstroemeria og lisianthus, og friske grønne blade giver ro.":"A soft and romantic bouquet in pastel colours. Roses in pink, lilac and peach stand together with fragrant purple stocks, pink alstroemeria and lisianthus, and fresh green leaves give it a calm feel.","En brudebuket til jer, der gerne vil have farve. Dybe bordeaux georginer og bløde hvide lisianthus møder kølig blå mandstro og lyseblå småblomster. Den er bundet løst med eukalyptus og et cremefarvet silkebånd og er smuk til et bryllup i efteråret eller vinteren.":"A bridal bouquet for couples who want colour. Deep burgundy dahlias and soft white lisianthus meet cool blue eryngium and small light blue flowers. It is loosely tied with eucalyptus and a cream silk ribbon and is beautiful for an autumn or winter wedding.","En dyb og romantisk buket. Klare røde roser står mod mørkt lilla anemoner og runde bordeaux krysantemum, og runde eukalyptusblade og friske kviste af thuja gør den let og grøn.":"A deep and romantic bouquet. Bright red roses stand against dark purple anemones and round burgundy chrysanthemums, and round eucalyptus leaves and fresh sprigs of thuja make it light and green.","En festlig og fyldig buket i rosa og bordeaux. Lyserøde roser og alstroemeria møder store bordeaux krysantemum og dybrøde nelliker, og grene af fyr og eukalyptus gør den frisk. Pakket ind i blødt rosa papir, så den er klar til at blive givet.":"A festive, full bouquet in pink and burgundy. Pink roses and alstroemeria meet large burgundy chrysanthemums and deep red carnations, and sprigs of pine and eucalyptus keep it fresh. Wrapped in soft pink paper, ready to give.","En glad og farverig buket, der lyser op i stuen. Store orange og ferskenfarvede roser står sammen med gul gyldenris, blå mandstro og pink løvemund, og eukalyptus binder det hele sammen.":"A happy, colourful bouquet that brightens up the living room. Large orange and peach roses stand together with yellow goldenrod, blue eryngium and pink snapdragons, and eucalyptus ties it all together.","En høj og fyldig buket med pink roser og hvide liljer, som står frem mod hvid løvemund og brudeslør. Nogle af liljerne er endnu knopper, så buketten ændrer sig fra dag til dag.":"A tall, full bouquet of pink roses and white lilies that stand out against white snapdragons and gypsophila. Some of the lilies are still in bud, so the bouquet changes from day to day.","En lang, liggende dekoration af friske grangrene med dybrøde roser, grankogler, tørrede strå og et bånd i naturfarve. Den er lavet til at ligge på graven eller gravstenen og holder sig flot i den kolde tid.":"A long, flat arrangement of fresh spruce branches with deep red roses, pine cones, dried grasses and a natural-coloured ribbon. It is made to lie on the grave or the gravestone and stays beautiful in the cold season.","En lys og elegant buket i hvidt og grønt. Store og små hvide roser, fyldte hvide tulipaner og høj hvid løvemund får plads mellem friske eukalyptusblade. Den passer til næsten alle lejligheder.":"A light and elegant bouquet in white and green. Large and small white roses, double white tulips and tall white snapdragons sit among fresh eucalyptus leaves. It suits almost any occasion.","En mindre rund buket af røde og cremefarvede roser med brudeslør og blonde. Den passer til brudebuketten og er let at holde i hånden hele dagen.":"A smaller round bouquet of red and cream roses with gypsophila and lace. It matches the bridal bouquet and is easy to hold all day.","En ren og rolig buket af hvide roser. Brudeslør og friske eukalyptusblade gør den let og luftig, og et hvidt satinbånd samler den. Den passer lige så godt på et sofabord som i en hånd.":"A clean and calm bouquet of white roses. Gypsophila and fresh eucalyptus leaves make it light and airy, and a white satin ribbon holds it together. It looks just as good on a coffee table as in a hand.","En romantisk kærlighedsbuket med røde og cremefarvede roser, omkranset af brudeslør og bundet med et bredt blondebånd. Til kæresten, konen eller hende, du holder af. Til Valentinsdag, jeres årsdag eller bare fordi.":"A romantic love bouquet with red and cream roses, surrounded by gypsophila and tied with a wide lace ribbon. For your girlfriend, your wife or the one you care about. For Valentine's Day, your anniversary or just because.","En rund, klassisk brudebuket af røde og cremefarvede roser med brudeslør og blonde. Fortæl os om kjolen og jeres dag, så tilpasser vi størrelse, farver og bånd.":"A round, classic bridal bouquet of red and cream roses with gypsophila and lace. Tell us about the dress and your day, and we'll adjust the size, colours and ribbon.","En stor brudebuket til vinterbrylluppet. Hvide amaryllis lyser op mellem små bordeaux krysantemum, ferskenfarvede nelliker og orange bær, og grene af fyr, eukalyptus og voksblomst gør den luftig. Bundet med et dybrødt silkebånd.":"A large bridal bouquet for a winter wedding. White amaryllis shine between small burgundy chrysanthemums, peach carnations and orange berries, and sprigs of pine, eucalyptus and waxflower make it airy. Tied with a deep red silk ribbon.","En stor og romantisk brudebuket. De dybrøde roser sidder tæt foroven og løber ud i en lang kaskade af brudeslør og fint grønt, som falder blødt ned langs kjolen. Bundet med et lyserødt satinbånd og et lille vedhæng med forbogstav.":"A large and romantic bridal bouquet. The deep red roses sit close together at the top and flow into a long cascade of gypsophila and delicate greenery that falls softly along the dress. Tied with a pink satin ribbon and a small charm with an initial.","En varm og festlig buket med kobberfarvede roser, mørkerøde nelliker og en rosa orkidé. Grå eukalyptus, gran, grankogler og røde bær gør den hyggelig og vinterlig, og de små Dannebrogsflag gør den klar til fødselsdagen.":"A warm and festive bouquet with copper roses, dark red carnations and a pink orchid. Grey eucalyptus, spruce, pine cones and red berries make it cosy and wintry, and the small Danish flags make it ready for the birthday.","En varm og lidt eksotisk buket med rosa cymbidium-orkidéer, lilla roser og dybrøde nelliker. Små grankogler, røde skimmia og friske grene gør den hyggelig og vinterlig.":"A warm and slightly exotic bouquet with pink cymbidium orchids, lilac roses and deep red carnations. Small pine cones, red skimmia and fresh sprigs make it cosy and wintry.","En værdig bårebuket af pink roser, hvide liljer og løvemund med roligt grønt. Skal den være lysere, mørkere eller uden liljer, så sig til, så tilpasser vi den.":"A dignified funeral bouquet of pink roses, white lilies and snapdragons with calm greenery. If you would like it lighter, darker or without lilies, just tell us and we'll adjust it.","Et hjerte af frisk, grøn mos med en bue af mørkerøde roser, hvide kalla og brudeslør. Hjertet kan stå ved kisten under bisættelsen og lægges på graven bagefter.":"A heart of fresh green moss with an arc of dark red roses, white calla lilies and gypsophila. The heart can stand by the coffin during the funeral and be placed on the grave afterwards.","Et smukt og stille hjerte, tæt dækket af hvide og cremefarvede roser, hvide småblomster og voksblomst, med en kant af fint grønt. Hjertet kan stå ved kisten eller urnen og lægges på graven bagefter.":"A beautiful, quiet heart, densely covered with white and cream roses, small white flowers and waxflower, with an edge of delicate greenery. The heart can stand by the coffin or urn and be placed on the grave afterwards.","En lys og glad buket, der minder om en sommerdag. Gule roser og store hvide liljer står mellem blå ridderspore og små lilla asters, og friskt grønt gør den let og luftig.":"A bright and happy bouquet that feels like a summer day. Yellow roses and large white lilies stand among blue delphinium and small purple asters, and fresh greenery makes it light and airy.","Et åbent hjerte i rødt og hvidt. Dybrøde roser og røde nelliker veksler med hvide roser, lisianthus og ammi, og fint grønt og små lyserøde blomster gør det let. Forneden løber blomsterne ud i en lille hale. Hjertet kan stå ved kisten eller urnen og lægges på graven bagefter.":"An open heart in red and white. Deep red roses and red carnations alternate with white roses, lisianthus and ammi, and delicate greenery and small pink flowers make it light. At the bottom the flowers run out into a small tail. The heart can stand by the coffin or urn and be placed on the grave afterwards.","Roser, liljer, ridderspore, asters og grønt":"Roses, lilies, delphinium, asters and greenery","Røde roser, hvide roser, nelliker, lisianthus, ammi, voksblomst og grønt":"Red roses, white roses, carnations, lisianthus, ammi, waxflower and greenery","Gul, hvid, blå og lilla":"Yellow, white, blue and purple","Rød, hvid og grøn":"Red, white and green","Blomster":"Flowers","Farver":"Colours","Passer til":"Suits","Duft":"Scent","Amaryllis, krysantemum, nelliker, voksblomst, orange bær, fyr og eukalyptus":"Amaryllis, chrysanthemums, carnations, waxflower, orange berries, pine and eucalyptus","Cymbidium-orkidé, roser, nelliker, skimmia, grankogler og grønt":"Cymbidium orchid, roses, carnations, skimmia, pine cones and greenery","Georginer, lisianthus, blå mandstro, lyseblå småblomster og eukalyptus":"Dahlias, lisianthus, blue eryngium, small light blue flowers and eucalyptus","Gran, røde roser, grankogler og tørrede strå":"Spruce, red roses, pine cones and dried grasses","Hvide og cremefarvede roser, hvide småblomster, voksblomst og fint grønt":"White and cream roses, small white flowers, waxflower and delicate greenery","Hvide roser, brudeslør og eukalyptus":"White roses, gypsophila and eucalyptus","Hvide roser, buketroser, fyldte tulipaner, løvemund og eukalyptus":"White roses, spray roses, double tulips, snapdragons and eucalyptus","Mos, mørkerøde roser, hvide kalla, brudeslør og grønt":"Moss, dark red roses, white calla lilies, gypsophila and greenery","Pink roser, hvide liljer, løvemund og grønt":"Pink roses, white lilies, snapdragons and greenery","Pink roser, hvide liljer, løvemund, brudeslør og grønt":"Pink roses, white lilies, snapdragons, gypsophila and greenery","Roser, anemoner, krysantemum, eukalyptus og thuja":"Roses, anemones, chrysanthemums, eucalyptus and thuja","Roser, gyldenris, blå mandstro, løvemund og eukalyptus":"Roses, goldenrod, blue eryngium, snapdragons and eucalyptus","Roser, krysantemum, nelliker, alstroemeria, skimmia, fyr og eukalyptus":"Roses, chrysanthemums, carnations, alstroemeria, skimmia, pine and eucalyptus","Roser, levkøj, alstroemeria, lisianthus og eukalyptus":"Roses, stocks, alstroemeria, lisianthus and eucalyptus","Roser, nelliker, orkidé, røde bær, eukalyptus, gran og grankogler":"Roses, carnations, orchid, red berries, eucalyptus, spruce and pine cones","Roser, vibeæg, julerose, bregne, sølvblad og eukalyptus":"Roses, fritillaries, Christmas rose, fern, silver leaf and eucalyptus","Røde roser, brudeslør og fint grønt":"Red roses, gypsophila and delicate greenery","Røde roser, cremefarvede roser og brudeslør":"Red roses, cream roses and gypsophila","Bordeaux, hvid og blå":"Burgundy, white and blue","Dybrød, hvid og lyserød":"Deep red, white and pink","Grøn, dybrød og natur":"Green, deep red and natural","Grøn, mørkerød og hvid":"Green, dark red and white","Hvid":"White","Hvid og grøn":"White and green","Hvid, bordeaux, fersken og grøn":"White, burgundy, peach and green","Hvid, creme og grøn":"White, cream and green","Kobber, bordeaux og grøn":"Copper, burgundy and green","Lilla, creme og bordeaux":"Lilac, cream and burgundy","Lyserød, lilla og fersken":"Pink, lilac and peach","Orange, fersken, gul og pink":"Orange, peach, yellow and pink","Pink, hvid og grøn":"Pink, white and green","Rosa, bordeaux og grøn":"Pink, burgundy and green","Rosa, lilla og dybrød":"Pink, lilac and deep red","Rød, creme og hvid":"Red, cream and white","Rød, lilla og bordeaux":"Red, purple and burgundy","Begravelse og bisættelse":"Funeral and burial","Bisættelse og begravelse":"Funeral and burial","Begravelse, bisættelse og gravsted":"Funeral, burial and grave","Brudepiger og andre i bryllupsfølget":"Bridesmaids and others in the wedding party","Bryllup, gerne i efterår og vinter":"Wedding, ideally in autumn and winter","Bryllup, især om vinteren":"Wedding, especially in winter","Fødselsdag, Mors dag og ny baby":"Birthday, Mother's Day and new baby","Fødselsdag, jubilæum og julehygge":"Birthday, anniversary and Christmas","Fødselsdag, jubilæum og store øjeblikke":"Birthday, anniversary and big moments","Fødselsdag, tak og god bedring":"Birthday, thank you and get well","Fødselsdag, tak og julehygge":"Birthday, thank you and Christmas","Fødselsdag, tak og til mor":"Birthday, thank you and for Mum","Fødselsdag, tillykke og kærlighed":"Birthday, congratulations and love","Fødselsdag, tillykke og tak":"Birthday, congratulations and thank you","Gravsted, mindedage og jul":"Grave, memorial days and Christmas","Kærlighed, Valentinsdag og fødselsdag":"Love, Valentine's Day and birthday","Kærlighed, Valentinsdag, årsdag og fødselsdag":"Love, Valentine's Day, anniversary and birthday","Tak, fødselsdag og nyt hjem":"Thank you, birthday and new home","Tak, ny baby, konfirmation og forår":"Thank you, new baby, confirmation and spring","Frisk duft af fyr":"Fresh scent of pine","Frisk duft af gran":"Fresh scent of spruce","Frisk duft af gran og eukalyptus":"Fresh scent of spruce and eucalyptus","Frisk og grøn fra eukalyptus":"Fresh and green from the eucalyptus","Let duft af roser og frisk eukalyptus":"Light scent of roses and fresh eucalyptus","Let og frisk duft":"Light, fresh scent","Let rosenduft":"Light rose scent","Let rosenduft og frisk eukalyptus":"Light rose scent and fresh eucalyptus","Let rosenduft og frisk fyr":"Light rose scent and fresh pine","Levkøjen dufter sødt og krydret":"The stocks smell sweet and spicy","Liljerne dufter kraftigt":"The lilies have a strong scent","Liljerne dufter kraftigt og sødt":"The lilies have a strong, sweet scent","Mild duft af roser og gran":"Mild scent of roses and spruce","Mild rosenduft":"Mild rose scent","Svag rosenduft":"Faint rose scent","Liljer er giftige for katte.":"Lilies are poisonous to cats.","Vasen på billedet medfølger ikke":"The vase in the picture is not included","Vaserne på billederne følger ikke med.":"The vases in the pictures are not included.","Pleje af blomsterne":"Flower care","Skær stilkene skråt over, brug rent vand og stil buketten køligt og væk fra direkte sol.":"Cut the stems at an angle, use clean water and keep the bouquet somewhere cool and out of direct sunlight.","Skær stilkene skråt over, giv dem rent vand hver anden dag, og stil buketten køligt og væk fra direkte sol og frugt.":"Cut the stems at an angle, give them clean water every other day, and keep the bouquet somewhere cool, away from direct sunlight and fruit.","Spørgsmål til buketten? Ring til os på":"Questions about the bouquet? Call us on","Læg i kurven":"Add to basket","Læg i kurven,":"Add to basket,","Lagt i kurven":"Added to basket","Fortsæt med at handle":"Continue shopping","Gå til kassen":"Go to checkout","Giv noget ekstra med":"Add something extra","Vin":"Wine","Sørgebånd":"Funeral ribbon","Et bånd med tekst på buketten. Den ene ende har jeres hilsen, den anden jeres navne.":"A ribbon with text on the bouquet. One end has your message, the other your names.","Ja, tilføj sørgebånd (+95 kr.)":"Yes, add a funeral ribbon (+95 kr.)","Tekst på båndet":"Text on the ribbon","Skriv selv eller tryk på et forslag":"Write your own or tap a suggestion","Tak for alt":"Thank you for everything","Hvil i fred":"Rest in peace","Vi savner dig":"We miss you","Æret være dit minde":"Honoured be your memory","Fra (jeres navne)":"From (your names)","fx Anne og Peter":"e.g. Anne and Peter","af 80 tegn i alt, så teksten kan stå pænt på båndet.":"of 80 characters in total, so the text fits nicely on the ribbon.","Skriv teksten til båndet":"Write the text for the ribbon","Se buketten":"See the bouquet","Brud med en buket af hvide roser, brudeslør og eukalyptus":"Bride holding a bouquet of white roses, gypsophila and eucalyptus","Brud med en rund buket af røde og cremefarvede roser og blondebånd":"Bride with a round bouquet of red and cream roses and a lace ribbon","Brudebuket med dybrøde roser og brudeslør, bundet med et lyserødt satinbånd":"Bridal bouquet of deep red roses and gypsophila, tied with a pink satin ribbon","Brudebuket med hvide amaryllis, bordeaux krysantemum, ferskenfarvede nelliker og fyr":"Bridal bouquet with white amaryllis, burgundy chrysanthemums, peach carnations and pine","Buket af hvide roser og eukalyptus med et hvidt satinbånd":"Bouquet of white roses and eucalyptus with a white satin ribbon","Buket med bordeauxfarvede georginer, hvide lisianthus og blå mandstro i en hånd":"Bouquet of burgundy dahlias, white lisianthus and blue eryngium held in a hand","Buket med cremefarvede og lilla roser, vibeæg og bregne i en glasvase":"Bouquet of cream and lilac roses, fritillaries and fern in a glass vase","Buket med hvide roser, tulipaner og løvemund i en blå og hvid vase":"Bouquet of white roses, tulips and snapdragons in a blue and white vase","Buket med kobberfarvede roser, mørkerøde nelliker, orkidé, gran og små Dannebrogsflag i en glasvase":"Bouquet of copper roses, dark red carnations, an orchid, spruce and small Danish flags in a glass vase","Buket med lyserøde roser, bordeaux krysantemum og røde nelliker i rosa papir, holdt i en hånd":"Bouquet of pink roses, burgundy chrysanthemums and red carnations in pink paper, held in a hand","Buket med lyserøde, lilla og ferskenfarvede roser og levkøj i en lyseblå vase":"Bouquet of pink, lilac and peach roses and stocks in a light blue vase","Buket med orange og ferskenfarvede roser, gyldenris og blå mandstro i en gul vase":"Bouquet of orange and peach roses, goldenrod and blue eryngium in a yellow vase","Buket med rosa orkidéer, lilla roser, røde nelliker og grankogler i en glasvase":"Bouquet of pink orchids, lilac roses, red carnations and pine cones in a glass vase","Buket med røde roser, lilla anemoner og bordeaux krysantemum i en hvid vase med grønne blade":"Bouquet of red roses, purple anemones and burgundy chrysanthemums in a white vase with green leaves","Hjerte af grøn mos med mørkerøde roser, hvide kalla og brudeslør på en gravsten":"Heart of green moss with dark red roses, white calla lilies and gypsophila on a gravestone","Hjerte af hvide og cremefarvede roser med fint grønt":"Heart of white and cream roses with delicate greenery","Høj buket med pink roser, hvide liljer og løvemund":"Tall bouquet of pink roses, white lilies and snapdragons","Liggende gravdekoration af gran med røde roser, grankogler og tørrede strå på sort granit":"Flat grave arrangement of spruce with red roses, pine cones and dried grasses on black granite","Nærbillede af georginer, lisianthus og blå mandstro med et cremefarvet silkebånd":"Close-up of dahlias, lisianthus and blue eryngium with a cream silk ribbon","Rund buket af røde og cremefarvede roser med stort blondebånd foran et gardin":"Round bouquet of red and cream roses with a large lace ribbon in front of a curtain","Rund buket af røde og cremefarvede roser på en lænestol, med blondebånd":"Round bouquet of red and cream roses on an armchair, with a lace ribbon","Den lange kaskade af brudeslør og grønt under de røde roser":"The long cascade of gypsophila and greenery below the red roses","Nærbillede af lyserøde roser, røde nelliker og bordeaux krysantemum":"Close-up of pink roses, red carnations and burgundy chrysanthemums","Nærbillede af rosa orkidéer, lilla roser og røde nelliker":"Close-up of pink orchids, lilac roses and red carnations","Nærbillede af ternede vibeæg, julerose og en cremefarvet rose":"Close-up of chequered fritillaries, a Christmas rose and a cream rose","Nærbillede af hvid amaryllis, bordeaux krysantemum og orange bær":"Close-up of white amaryllis, burgundy chrysanthemums and orange berries","Nærbillede af bordeaux krysantemum, lilla anemone og røde roser":"Close-up of burgundy chrysanthemums, a purple anemone and red roses","Nærbillede af orange og ferskenfarvede roser med gyldenris og mandstro":"Close-up of orange and peach roses with goldenrod and eryngium","Nærbillede af hvide roser, buketroser og fyldte tulipaner":"Close-up of white roses, spray roses and double tulips","Nærbillede af lilla levkøj, alstroemeria og roser i pastelfarver":"Close-up of purple stocks, alstroemeria and roses in pastel colours","Buket med gule roser, hvide liljer, blå ridderspore og lilla asters i en glasvase":"Bouquet of yellow roses, white lilies, blue delphinium and purple asters in a glass vase","Åbent hjerte af røde og hvide roser, røde nelliker og fint grønt":"Open heart of red and white roses, red carnations and delicate greenery","Gør gaven lidt større. Kort og vin bliver leveret sammen med buketten.":"Make the gift a little bigger. Cards and wine are delivered together with the bouquet.","Kort":"Card","Håndskrevet kort":"Handwritten card","Vi skriver din hilsen i hånden på et smukt kort, som følger med buketten.":"We write your message by hand on a beautiful card that comes with the bouquet.","Sidste hilsen-kort":"Farewell card","Et stille kort til bisættelsen eller begravelsen. Vi skriver din hilsen i hånden.":"A quiet card for the funeral or burial. We write your message by hand.","Motiv":"Design","Uden motiv":"No design","Vælg først et motiv.":"Choose a design first.","Hyggevin":"Hygge wine","Festvin":"Celebration wine","Luksusvin":"Luxury wine","En god og let vin til hverdagen og hyggen.":"A good, light wine for everyday and cosy evenings.","Mere fylde og smag. Til fødselsdagen og den gode middag.":"More body and flavour. For birthdays and a good dinner.","Til de helt store dage. En flaske, man husker.":"For the really big days. A bottle to remember.","Hvilken slags vin?":"What kind of wine?","Rød":"Red","Bobler":"Sparkling","Rosé":"Rosé","Vælg først hvilken slags vin du vil have.":"First choose what kind of wine you want.","Vælg først, hvor meget vinen må koste. Bagefter vælger du rød, hvid, bobler eller rosé.":"First choose how much the wine may cost. Then you choose red, white, sparkling or rosé.","Vi sælger kun vin til personer over 18 år.":"We only sell wine to people over 18.","Vi sælger kun vin til personer, der er fyldt 18 år.":"We only sell wine to people aged 18 or over.","Antal":"Quantity","Flere":"More","Færre":"Fewer","Vælg":"Choose","Fortryd":"Cancel","Kort og vin bliver leveret sammen med en buket. Vælg også en buket.":"Cards and wine are delivered together with a bouquet. Please choose a bouquet too.","Tilføj kort eller vin":"Add a card or wine","Hånd der holder et kort med teksten Du er guld værd":"Hand holding a card that says \"Du er guld værd\" (You're worth your weight in gold)","Hånd der holder et kort med teksten En sidste hilsen":"Hand holding a card that says \"En sidste hilsen\" (A last farewell)","Fem flasker vin: rød, hvid, mousserende, rosé og pinot noir":"Five bottles of wine: red, white, sparkling, rosé and pinot noir","Seks flasker vin, blandt andet bordeaux, riesling, crémant og rosé":"Six bottles of wine, including Bordeaux, Riesling, Crémant and rosé","Tre flasker vin: rød, mousserende og rosé":"Three bottles of wine: red, sparkling and rosé","Bestilling":"Order","Din bestilling":"Your order","Kurven er tom":"Your basket is empty","Vælg en buket for at komme i gang.":"Choose a bouquet to get started.","Brug for hjælp? Ring til os på":"Need help? Call us on","Levering eller afhentning":"Delivery or pickup","Levering":"Delivery","Afhentning":"Pickup","Afhentning i butikken":"Pickup in the shop","Vi kører buketten ud til modtageren.":"We drive the bouquet out to the recipient.","Holmbladsgade 11. Hent den i vores åbningstid.":"Holmbladsgade 11. Pick it up during our opening hours.","Hvor skal buketten hen?":"Where is the bouquet going?","Til en bisættelse eller begravelse":"For a funeral or burial","Vi leverer buketten i kirken eller kapellet i god tid før ceremonien.":"We deliver the bouquet to the church or chapel in good time before the ceremony.","Til en adresse":"To an address","For eksempel til de pårørende eller til et hjem.":"For example to the family or to a home.","Afdødes navn":"Name of the deceased","Kirkens adresse":"Church address","fx Sundby Kirke":"e.g. Sundby Church","Dagen for bisættelsen":"Day of the funeral","Tidspunkt for bisættelsen":"Time of the funeral","Vælg tidspunkt":"Choose a time","Vælg dagen for bisættelsen":"Choose the day of the funeral","Vælg dagen for bisættelsen i kalenderen, og skriv kirkens adresse herunder.":"Choose the day of the funeral in the calendar, and enter the church's address below.","Modtager":"Recipient","Modtagerens navn":"Recipient's name","Vej og husnummer":"Street and house number","Etage og dør":"Floor and door","fx st. tv eller 2. th":"e.g. 2nd floor, left","Navn på dørklokken":"Name on the doorbell","Postnummer":"Postcode","By":"Town","Adressen er":"The address is","Bolig":"Home","Arbejdsplads":"Workplace","Hospital eller plejehjem":"Hospital or care home","Kirke eller kapel":"Church or chapel","Andet":"Other","Modtagerens mobilnummer":"Recipient's mobile number","Jeg kender ikke nummeret":"I don't know the number","Skriv modtagerens nummer, ikke dit eget. Vi ringer kun, hvis vi har svært ved at finde frem til modtageren.":"Enter the recipient's number, not your own. We only call if we have trouble finding the recipient.","Uden modtagerens nummer kan det blive svært at aflevere buketten. Vi gør vores bedste for at finde frem, men vi kan ikke love, at leveringen lykkes.":"Without the recipient's number it can be hard to deliver the bouquet. We will do our best to find them, but we cannot promise that the delivery will succeed.","Det er samme nummer som dit eget. Er det modtagerens?":"That is the same number as your own. Is it the recipient's?","Besked til chaufføren (valgfri)":"Message for the driver (optional)","fx ring på nederste klokke":"e.g. ring the bottom bell","Hvis ingen åbner døren":"If nobody answers the door","Stil den ved døren":"Leave it by the door","Friske blomster tåler ikke at stå længe ude i frost eller sol, så vælg det der passer til modtageren.":"Fresh flowers don't cope well with standing outside for long in frost or sun, so choose what suits the recipient.","Tag den med tilbage til butikken":"Take it back to the shop","Vi opbevarer buketten kølig hos os på Holmbladsgade 11, og du eller modtageren kan hente den, når det passer. Vi giver besked.":"We keep the bouquet cool with us at Holmbladsgade 11, and you or the recipient can pick it up when it suits you. We'll let you know.","Hvis ingen åbner: stil den ved døren":"If nobody answers: leave it by the door","Leveringsdag og tidsrum":"Delivery day and time slot","Afhentningsdag":"Pickup day","Vælg dag":"Choose a day","Bestil senest dagen før, så leverer vi på den dag, du vælger. Du vælger selv tidsrummet:":"Order by the day before and we'll deliver on the day you choose. You pick the time slot:","Bestil senest dagen før. Du vælger selv dag og tidsrum:":"Order by the day before. You pick the day and time slot:","Bestil senest dagen før. Skal det gå hurtigere, så ring til os på":"Order by the day before. If you need it sooner, call us on",", så ser vi, om vi kan nå det.":", and we'll see if we can make it.",", så ser vi, hvad vi kan gøre.":", and we'll see what we can do.","Forrige uge":"Previous week","Næste uge":"Next week","Man":"Mon","Tir":"Tue","Ons":"Wed","Tor":"Thu","Fre":"Fri","Lør":"Sat","Søn":"Sun","jan":"Jan","feb":"Feb","mar":"Mar","apr":"Apr","maj":"May","jun":"Jun","jul":"Jul","aug":"Aug","sep":"Sep","okt":"Oct","nov":"Nov","dec":"Dec","I dag":"Today","I morgen":"Tomorrow","Fuldt":"Full","Dage med":"Days marked","er fuldt booket. Ring til os på":"are fully booked. Call us on","Tryk på den dag, du vil have buketten.":"Tap the day you want the bouquet.","Du har valgt":"You have chosen","Vælg tidsrum":"Choose a time slot","Vælg tidsrum:":"Choose a time slot:","Kort til buketten":"Card for the bouquet","Hvem skal have buketterne?":"Who are the bouquets for?","Du har flere buketter i kurven. Skal de til den samme person, eller til forskellige personer?":"You have several bouquets in the basket. Are they for the same person, or for different people?","Alle til den samme person":"All for the same person","Vi leverer buketterne sammen til én adresse.":"We deliver the bouquets together to one address.","Til forskellige personer":"For different people","Du skriver modtager, adresse og dag for hver buket. Hver buket bliver sin egen levering.":"You enter the recipient, address and day for each bouquet. Each bouquet becomes its own delivery.","Udfyld modtager, dag og kort for hver buket. Tryk på en buket for at skifte.":"Fill in the recipient, day and card for each bouquet. Tap a bouquet to switch.","Hvilken buket skal kort og vin følge med?":"Which bouquet should the cards and wine go with?","Udfyldt":"Filled in","Mangler oplysninger":"Details missing","Vælg, om buketterne skal til den samme person":"Choose whether the bouquets are for the same person","Prisen for levering kommer, når du har skrevet postnummeret for hver buket.":"The delivery price appears when you have entered the postcode for each bouquet.","Ja, tilføj et kort":"Yes, add a card","Din hilsen:":"Your message:","Kort:":"Card:","Vi skriver din hilsen i hånden. Selve hilsenen skriver du i kassen.":"We write your message by hand. You write the message itself at checkout.","Skriv din besked":"Write your message","af 200 tegn":"of 200 characters","Skriv mit navn på kortet":"Write my name on the card","Du har valgt et håndskrevet kort. Skriv din hilsen her, så skriver vi den i hånden.":"You have chosen a handwritten card. Write your message here and we'll write it by hand.","Dine oplysninger":"Your details","Dit navn":"Your name","E-mail (til ordrebekræftelse)":"Email (for the order confirmation)","Dit mobilnummer":"Your mobile number","Så vi kan ringe, hvis vi ikke kan finde adressen eller modtageren. Vi bruger kun nummeret til leveringen.":"So we can call if we cannot find the address or the recipient. We only use the number for the delivery.","Du har vin i kurven. Vi sælger kun vin til personer over 18 år.":"You have wine in your basket. We only sell wine to people over 18.","Jeg er fyldt 18 år":"I am 18 or over","Jeg har læst og accepterer":"I have read and accept the","handelsbetingelserne":"terms and conditions","Læs, hvordan vi passer på dine oplysninger, i vores":"Read how we look after your information in our","privatlivspolitik":"privacy policy","I alt":"Total","Levering hertil koster":"Delivery here costs","(zone 1: Amager og Christianshavn).":"(zone 1: Amager and Christianshavn).","(zone 2: Dragør og resten af København).":"(zone 2: Dragør and the rest of Copenhagen).","(zone 3: uden for København).":"(zone 3: outside Copenhagen).","Prisen for levering kommer, når du har skrevet postnummeret.":"The delivery price appears once you have entered the postcode.","Afhentning i butikken er gratis. Du ser den samlede pris, før du betaler.":"Pickup in the shop is free. You see the total price before you pay.","Til bisættelse":"For the funeral","Til bisættelsen":"For the funeral","(vælg dag og tidspunkt)":"(choose a day and time)","(vælg dag og tidsrum)":"(choose a day and time slot)","(vælg dag)":"(choose a day)","i butikken (vælg dag)":"in the shop (choose a day)","Betal med MobilePay":"Pay with MobilePay","Færdiggør køb":"Complete purchase","Vi får ikke dine kortoplysninger. Betalingen sker hos MobilePay.":"We don't receive your card details. The payment takes place with MobilePay.","Betalingen er ikke gennemført. Tryk på \"Betal med MobilePay\" for at prøve igen.":"The payment was not completed. Tap \"Pay with MobilePay\" to try again.","Betalingen blev afvist, og du er ikke blevet trukket. Prøv igen, eller ring til os på":"The payment was declined and you have not been charged. Try again, or call us on","Udfyld dette felt":"Please fill in this field","Sæt flueben for at acceptere handelsbetingelserne":"Tick the box to accept the terms and conditions","Sæt flueben for at bekræfte, at du er fyldt 18 år":"Tick the box to confirm that you are 18 or over","Vælg hvor buketten skal hen":"Choose where the bouquet is going","Vælg tidspunktet for bisættelsen":"Choose the time of the funeral","Vælg et tidsrum":"Choose a time slot","Vælg hvad vi skal gøre, hvis ingen åbner døren":"Choose what we should do if nobody answers the door","Vælg en dag i kalenderen":"Choose a day in the calendar","Skriv en rigtig e-mail, fx navn@mail.dk":"Enter a valid email, e.g. name@mail.dk","Skriv et postnummer med 4 cifre":"Enter a 4-digit postcode","Dagen er desværre blevet fuldt booket. Vælg en anden dag, eller ring til os.":"Sorry, that day is now fully booked. Choose another day, or call us.","Godkend betalingen i MobilePay":"Approve the payment in MobilePay","I den rigtige version åbner MobilePay nu, og du godkender betalingen i appen. Her kan du prøve, hvad der sker bagefter.":"In the real version MobilePay opens now and you approve the payment in the app. Here you can try what happens afterwards.","Beløb":"Amount","Godkend betaling":"Approve payment","Afvis betaling":"Decline payment","Luk uden at betale":"Close without paying","Tak for din bestilling!":"Thank you for your order!","Tak for din bestilling":"Thank you for your order","Betalingen er godkendt, og vi har sendt en bekræftelse til":"The payment is approved, and we have sent a confirmation to","Dit ordrenummer er":"Your order number is","Dine ordrenumre er":"Your order numbers are","Prototype: Der bliver ikke sendt en mail. Ordrerne kan ses på admin-siden.":"Prototype: No email is sent. The orders can be seen on the admin page.","Prototype: Der bliver ikke sendt en mail. Ordren kan ses på admin-siden.":"Prototype: No email is sent. The order can be seen on the admin page.","Det har du bestilt":"What you ordered","I alt, betalt med MobilePay":"Total, paid with MobilePay","Har du spørgsmål til din bestilling, så ring til os på":"If you have questions about your order, call us on",". Husk dit ordrenummer.":". Please have your order number ready.","Til forsiden":"To the home page","Udskriv":"Print","Book en snak om jeres bryllup":"Book a chat about your wedding","Book en snak om jeres bryllup, så ringer vi og hjælper med resten af blomsterne.":"Book a chat about your wedding, and we'll call you and help with the rest of the flowers.","Book en snak, så hjælper vi med resten.":"Book a chat and we'll help with the rest.","Skal I bruge flere blomster til brylluppet?":"Do you need more flowers for the wedding?","Vil I tale med os først?":"Would you like to talk to us first?","Skriv jeres navne, telefonnummer og datoen for brylluppet, så ringer vi til jer. Sammen finder vi blomster, farver og pris, der passer til jer. Det er helt uforpligtende.":"Enter your names, phone number and the wedding date, and we'll call you. Together we'll find flowers, colours and a price that suit you. There is no obligation.","Vi aftaler blomster, farver og pris sammen med jer.":"We agree on flowers, colours and price together with you.","Jeres navne":"Your names","Telefonnummer":"Phone number","Dato for brylluppet":"Wedding date","Skriv datoen for brylluppet":"Enter the wedding date","Skriv gerne til os, før vi ringer (valgfri)":"Feel free to write to us before we call (optional)","fx farver, kjolen, stemningen og hvor mange buketter I skal bruge":"e.g. colours, the dress, the mood and how many bouquets you need","Send mig en sms, før I ringer":"Text me before you call","Send":"Send","I kan også ringe til os på":"You can also call us on","Vi bruger kun jeres oplysninger til at kontakte jer om brylluppet. Læs mere i vores":"We only use your information to contact you about the wedding. Read more in our","Prototype: beskeden bliver ikke sendt endnu.":"Prototype: the message is not sent yet.","Svar om levering, betaling og afhentning. Fandt du ikke svaret, så ring til os på":"Answers about delivery, payment and pickup. If you don't find the answer, call us on","Fandt du ikke svaret? Ring til os på":"Didn't find the answer? Call us on","Hvornår kan I levere?":"When can you deliver?","Tidligst dagen efter, du har bestilt. Du vælger selv tidsrummet:":"At the earliest the day after you order. You choose the time slot:",". Prisen for levering ser du i kassen, når du har skrevet adressen.":". You'll see the delivery price at checkout once you've entered the address.","Kan jeg få leveret blomster samme dag?":"Can I get flowers delivered the same day?","Ikke når du bestiller her på siden, for vi binder buketten frisk til dagen. Har du travlt, så ring til os på":"Not when you order here on the site, because we make the bouquet fresh for the day. If you are in a hurry, call us on","Hvad koster det at få leveret blomster?":"How much does flower delivery cost?","Det afhænger af, hvor buketten skal hen. Når du har skrevet postnummeret i kassen, ser du prisen for levering og den samlede pris, før du betaler.":"It depends on where the bouquet is going. Once you have entered the postcode at checkout, you will see the delivery price and the total price before you pay.","Hvad sker der, hvis modtageren ikke er hjemme?":"What happens if the recipient is not at home?","Vi ringer altid på først. Når du bestiller, vælger du, om vi skal stille buketten forsvarligt ved døren eller tage den med tilbage til butikken, hvor den kan hentes.":"We always ring the bell first. When you order, you choose whether we should leave the bouquet safely by the door or take it back to the shop, where it can be picked up.","Hvorfor skal I bruge modtagerens telefonnummer?":"Why do you need the recipient's phone number?","Kan jeg hente buketten i butikken?":"Can I pick up the bouquet in the shop?","Ja. Vælg Afhentning i kassen og den dag, du vil hente den. Du finder os på Holmbladsgade 11, 2300 København S. Vi har åbent mandag-fredag 9:30-18:30, lørdag 10:00-18:00 og søndag 10:00-17:00.":"Yes. Choose Pickup at checkout and the day you want to collect it. You'll find us at Holmbladsgade 11, 2300 København S. We are open Monday-Friday 9:30-18:30, Saturday 10:00-18:00 and Sunday 10:00-17:00.","Hvordan betaler jeg?":"How do I pay?","Med MobilePay. Når du trykker på Betal, åbner MobilePay, og du godkender betalingen i appen. Du skal ikke oprette en konto hos os. Er I en virksomhed og vil have en faktura, så ring til os.":"With MobilePay. When you tap Pay, MobilePay opens and you approve the payment in the app. You don't need to create an account with us. If you are a business and want an invoice, call us.","Kan jeg skrive et kort til buketten?":"Can I write a card for the bouquet?","Ja. I kassen kan du skrive en hilsen på op til 200 tegn. Du vælger selv, om dit navn skal stå på kortet. Vil du have hilsenen skrevet i hånden, så vælg et håndskrevet kort under":"Yes. At checkout you can write a message of up to 200 characters. You choose whether your name goes on the card. If you want the message written by hand, choose a handwritten card under","Kan jeg give vin med buketten?":"Can I add wine to the bouquet?","Ja. Under":"Yes. Under","vælger du mellem tre prisniveauer og derefter rød, hvid, bobler eller rosé. Vinen bliver leveret sammen med buketten. Vi sælger kun vin til personer over 18 år.":"you choose between three price levels and then red, white, sparkling or rosé. The wine is delivered together with the bouquet. We only sell wine to people over 18.","Kan jeg bestille blomster til en begravelse?":"Can I order flowers for a funeral?","finder du bårebuketter, hjerter og gravdekorationer. Vi kan levere til kirken, kapellet eller hjemmet. Ring gerne, hvis du vil have hjælp til at vælge.":"you will find funeral bouquets, hearts and grave arrangements. We can deliver to the church, the chapel or the home. Feel free to call if you would like help choosing.","Følger vasen med?":"Is the vase included?","Nej. Vaserne på billederne er kun med for at vise buketten, og de følger ikke med. Buketten bliver leveret uden vase. Det står også ved de buketter, der er fotograferet i en vase.":"No. The vases in the pictures are only there to show the bouquet, and they are not included. The bouquet is delivered without a vase. This is also noted on the bouquets photographed in a vase.","Hvordan holder blomsterne sig længst?":"How do the flowers last longest?","Vælg dagen i kassen, og hent buketten på Holmbladsgade 11. Vi har åbent mandag-fredag 9:30-18:30, lørdag 10:00-18:00 og søndag 10:00-17:00.":"Choose the day at checkout, and pick up the bouquet at Holmbladsgade 11. We are open Monday-Friday 9:30-18:30, Saturday 10:00-18:00 and Sunday 10:00-17:00.","Vi har åbent mandag-fredag 9:30-18:30, lørdag 10:00-18:00 og søndag 10:00-17:00. Bestil senest dagen før. Skal det gå hurtigere, så ring til os på":"We are open Monday-Friday 9:30-18:30, Saturday 10:00-18:00 and Sunday 10:00-17:00. Order by the day before. If you need it sooner, call us on",". Skal det gå hurtigere, så ring til os, så ser vi, om vi kan nå det.":". If you need it sooner, call us and we'll see if we can make it.","Bestil i dag, så leverer vi tidligst i morgen.":"Order today and we can deliver tomorrow at the earliest.","Vi ringer altid på først og prøver at give den personligt. Hvis ingen åbner, stiller vi buketten forsvarligt ved indgangen.":"We always ring the bell first and try to hand it over in person. If nobody answers, we leave the bouquet safely by the entrance.","Handelsbetingelser":"Terms and conditions","Udkast. Gul tekst skal udfyldes eller besluttes af butikken. Lad en jurist eller revisor læse det igennem, før siden går i luften.":"Draft. Yellow text must be filled in or decided by the shop. Have a lawyer or accountant read it through before the site goes live.","Senest opdateret 30. december 2026.":"Last updated 30 December 2026. This is a translation. If the English and Danish versions differ, the Danish version applies.","1. Hvem er vi":"1. Who we are","Telefon:":"Phone:","E-mail:":"Email:",". E-mail:":". Email:",". CVR-nr.: 20795700":". CVR no.: 20795700","CVR-nr.: 20795700":"CVR no.: 20795700","tilføjes":"to be added","beløb tilføjes":"amount to be added","2. Sådan bestiller du":"2. How to order","Du kan bestille uden at oprette en konto. Aftalen er indgået, når du har godkendt betalingen i MobilePay. Du får en ordrebekræftelse på e-mail. Tjek, at oplysningerne er rigtige, og ring til os, hvis der er en fejl.":"You can order without creating an account. The agreement is made when you have approved the payment in MobilePay. You will receive an order confirmation by email. Check that the details are correct, and call us if there is a mistake.","3. Priser":"3. Prices","Alle priser er i danske kroner og med 25 % moms. Levering koster:":"All prices are in Danish kroner and include 25% VAT. Delivery costs:","4. Betaling":"4. Payment","Du betaler med MobilePay. Når du godkender betalingen, bliver beløbet reserveret på din konto. Pengene bliver først trukket, når buketten bliver sendt afsted eller er klar til at blive hentet. Vi ser aldrig dine kortoplysninger.":"You pay with MobilePay. When you approve the payment, the amount is reserved in your account. The money is only taken when the bouquet is sent out or is ready to be picked up. We never see your card details.","5. Levering":"5. Delivery","Vi ringer altid på. Hvis ingen åbner, gør vi det, du har valgt: Vi stiller buketten forsvarligt ved døren, eller vi tager den med tilbage til butikken, hvor den kan hentes. Når buketten er stillet ved døren, er den modtagerens ansvar.":"We always ring the bell. If nobody answers, we do what you have chosen: we leave the bouquet safely by the door, or we take it back to the shop, where it can be picked up. Once the bouquet has been left by the door, it is the recipient's responsibility.","Er adressen eller modtagerens telefonnummer forkert eller ukendt, kan vi ikke love, at leveringen lykkes. En ny levering koster":"If the address or the recipient's phone number is wrong or unknown, we cannot promise that the delivery will succeed. A new delivery costs","6. Afhentning":"6. Pickup","Du henter buketten i butikken på den dag, du har valgt, i vores åbningstid: mandag-fredag 9:30-18:30, lørdag 10:00-18:00 og søndag 10:00-17:00.":"You pick up the bouquet in the shop on the day you have chosen, during our opening hours: Monday-Friday 9:30-18:30, Saturday 10:00-18:00 and Sunday 10:00-17:00.","7. Om blomsterne":"7. About the flowers","Alle buketter bliver bundet i hånden. Billederne viser eksempler. Blomster skifter med årstiden, så din buket kan se lidt anderledes ud. Mangler vi en blomst, bruger vi en anden i samme farve og stil og til mindst samme værdi.":"All bouquets are made by hand. The pictures show examples. Flowers change with the seasons, so your bouquet may look a little different. If we are missing a flower, we use another one in the same colour and style and of at least the same value.","8. Fortrydelsesret":"8. Right of withdrawal","Der er ikke fortrydelsesret på friske blomster, fordi de hurtigt bliver dårlige. Der er heller ikke fortrydelsesret på ting, der er lavet efter dine ønsker, fx et kort med din hilsen eller et sørgebånd med tekst (forbrugeraftaleloven § 18, stk. 2, nr. 3 og 4).":"There is no right of withdrawal on fresh flowers, because they quickly perish. Nor is there a right of withdrawal on items made to your wishes, e.g. a card with your message or a ribbon with text (Danish Consumer Contracts Act, section 18(2)(3) and (4)).","For vin har du 14 dages fortrydelsesret fra den dag, vinen er leveret, hvis flasken ikke er åbnet.":"For wine you have a 14-day right of withdrawal from the day the wine is delivered, if the bottle has not been opened.","Hvordan vin returneres, og hvem der betaler for det, skal besluttes.":"How wine is returned, and who pays for it, still needs to be decided.","9. Afbestilling":"9. Cancellations","Afbestilling skal ske over telefonen. Ringer du senest dagen før levering eller afhentning, får du pengene tilbage. Ringer du senere, kan vi ikke garantere, at du får pengene tilbage. For brudebuketter er fristen 2 dage før.":"Cancellations must be made by phone. If you call no later than the day before delivery or pickup, you get your money back. If you call later, we cannot guarantee that you get your money back. For bridal bouquets the deadline is 2 days before.","10. Hvis der er noget galt":"10. If something is wrong","Er du eller modtageren ikke tilfreds med buketten, så kontakt os samme dag, gerne med et billede. Så finder vi en løsning, fx en ny buket eller pengene tilbage. Du har altid reklamationsret efter købeloven.":"If you or the recipient are not happy with the bouquet, contact us the same day, preferably with a photo. Then we'll find a solution, e.g. a new bouquet or your money back. You always have the right to complain under the Danish Sale of Goods Act.","11. Vin":"11. Wine","12. Dine oplysninger":"12. Your information","13. Klager":"13. Complaints","Har du en klage, så kontakt os først. Finder vi ikke en løsning sammen, kan du klage til Nævnenes Hus, Toldboden 2, 8800 Viborg,":"If you have a complaint, please contact us first. If we cannot find a solution together, you can complain to Nævnenes Hus (the Danish Board of Appeal), Toldboden 2, 8800 Viborg,","På dage med mange bestillinger, fx Mors dag, kan vi lukke for flere bestillinger. Så står der \"Fuldt\" i kalenderen.":"On days with many orders, e.g. Mother's Day, we may stop taking more orders. The calendar then says \"Full\".","Privatlivspolitik":"Privacy policy","Her kan du læse, hvilke oplysninger vi gemmer, hvorfor, og hvor længe. Kort sagt: Vi bruger kun dine oplysninger til at binde, levere og betale for din buket. Vi sælger dem aldrig, og vi sender ikke reklamer.":"Here you can read what information we keep, why, and for how long. In short: we only use your information to make, deliver and take payment for your bouquet. We never sell it, and we don't send advertising.","1. Hvem har ansvaret for dine oplysninger":"1. Who is responsible for your information","2. Hvilke oplysninger vi gemmer":"2. What information we keep","Om dig:":"About you:","navn, e-mail og telefonnummer.":"name, email and phone number.","Om modtageren:":"About the recipient:","navn, adresse, telefonnummer og evt. navnet på dørklokken.":"name, address, phone number and, if given, the name on the doorbell.","Ved en bisættelse:":"For a funeral:","afdødes navn, kirke eller kapel og tidspunktet.":"the name of the deceased, the church or chapel and the time.","teksten på kortet og på sørgebåndet.":"the text on the card and on the funeral ribbon.","Ved bryllup:":"For weddings:","jeres navne, telefonnummer, bryllupsdato og jeres besked.":"your names, phone number, wedding date and your message.","3. Hvorfor vi gemmer dem":"3. Why we keep it","For at kunne binde, levere og tage betaling for din bestilling og sende dig en bekræftelse. Det er nødvendigt for at opfylde vores aftale med dig (GDPR artikel 6, stk. 1, litra b).":"So we can make, deliver and take payment for your order and send you a confirmation. This is necessary to fulfil our agreement with you (GDPR Article 6(1)(b)).","Modtagerens oplysninger bruger vi kun til at levere buketten. Det er vores legitime interesse (litra f).":"We only use the recipient's information to deliver the bouquet. This is our legitimate interest (point f).","Oplysninger fra bryllupsformularen bruger vi kun til at kontakte jer om brylluppet (litra b).":"We only use information from the wedding form to contact you about the wedding (point b).","Fakturaer skal vi gemme efter bogføringsloven (litra c).":"We must keep invoices under the Danish Bookkeeping Act (point c).","4. Hvem får dine oplysninger":"4. Who receives your information","MobilePay, som står for betalingen.":"MobilePay, which handles the payment.","Det firma, der driver vores hjemmeside og database (Cloudflare). De må kun bruge oplysningerne på vores vegne.":"The company that runs our website and database (Cloudflare). They may only use the information on our behalf.","Det firma, der sender vores kvitteringer på e-mail (Resend). De må kun bruge oplysningerne på vores vegne.":"The company that sends our receipts by email (Resend). They may only use the information on our behalf.","Den, der kører buketten ud, ser modtagerens navn, adresse og telefonnummer.":"The person delivering the bouquet sees the recipient's name, address and phone number.","Vi sælger aldrig dine oplysninger og giver dem ikke videre til reklame.":"We never sell your information or pass it on for advertising.","5. Hvor længe vi gemmer dem":"5. How long we keep it","Ordrer og fakturaer:":"Orders and invoices:","5 år fra udgangen af det regnskabsår, de hører til. Det kræver bogføringsloven.":"5 years from the end of the financial year they belong to. This is required by the Danish Bookkeeping Act.","Modtagerens navn, adresse og telefonnummer og teksten på kort og bånd:":"The recipient's name, address and phone number, and the text on cards and ribbons:","slettes 12 måneder efter leveringen.":"deleted 12 months after delivery.","Bryllupsforespørgsler:":"Wedding enquiries:","slettes 12 måneder efter brylluppet, eller tidligere, hvis I ikke bestiller hos os.":"deleted 12 months after the wedding, or earlier if you don't order from us.","6. Dine rettigheder":"6. Your rights","Du har ret til at se de oplysninger, vi har om dig, og til at få dem rettet eller slettet. Du kan også gøre indsigelse eller bede os om at begrænse, hvordan vi bruger dem, og du kan få dine oplysninger udleveret. Ring eller skriv til os. Oplysninger, som bogføringsloven kræver, at vi gemmer, kan vi dog først slette, når tiden er gået.":"You have the right to see the information we hold about you and to have it corrected or deleted. You can also object or ask us to restrict how we use it, and you can have your information handed over to you. Call or write to us. Information that the Bookkeeping Act requires us to keep can only be deleted once that period has passed.","7. Klage":"7. Complaints","Er du utilfreds med, hvordan vi bruger dine oplysninger, så kontakt os først. Så finder vi en løsning sammen.":"If you are unhappy with how we use your information, please contact us first. Then we'll find a solution together.","8. Cookies":"8. Cookies","Vi bruger ikke cookies til statistik eller reklame. Siden gemmer kun din kurv i din egen browser, så den ikke forsvinder, hvis du lukker siden. Kortet over butikken kommer fra Google Maps og bliver først hentet, når du trykker på \"Vis kort\". Derfor spørger vi ikke om lov til cookies.":"We don't use cookies for statistics or advertising. The site only saves your basket in your own browser so it doesn't disappear if you close the page. The map of the shop comes from Google Maps and is only loaded when you tap \"Show map\". That's why we don't ask for permission to use cookies.","Noget gik galt, og bestillingen er ikke sendt.":"Something went wrong, and the order has not been sent.","Prøv igen, eller ring til os på":"Try again, or call us on","Ingen forbindelse. Tjek internettet, og prøv igen.":"No connection. Check your internet and try again.","Noget gik galt med betalingen. Ring til os på":"Something went wrong with the payment. Call us on","Beskeden blev ikke sendt. Prøv igen, eller ring til os på":"The message was not sent. Try again, or call us on","Ugyldige data.":"Something in the form is not right.","Beskeden er for lang.":"The message is too long.","Tjek telefonnummeret.":"Please check the phone number.","Vi kan tidligst levere i morgen. Vælg en anden dag.":"We can deliver tomorrow at the earliest. Choose another day.","Tjek e-mailadressen.":"Please check the email address.","Kurven er tom.":"Your basket is empty.","Ugyldigt antal.":"The quantity is not valid.","Sørgebånd kan kun vælges til bårebuketter.":"A funeral ribbon can only be added to funeral flowers.","Vælg en type.":"Please choose a type.","En vare findes ikke længere. Tjek kurven.":"An item is no longer available. Please check your basket.","Skriv et postnummer med 4 cifre.":"Enter a 4-digit postcode.","Vi kender ikke postnummeret. Tjek, at det er rigtigt.":"We don't recognise the postcode. Please check that it is correct.","Vælg hvad vi skal gøre, hvis ingen åbner døren.":"Choose what we should do if nobody answers the door.","Vælg et tidsrum.":"Choose a time slot.","Vælg tidspunktet for bisættelsen.":"Choose the time of the funeral.","Vælg en dato frem i tiden.":"Choose a date in the future.","Skriv datoen for brylluppet.":"Enter the wedding date."}/*>EN*/;
const MON_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY_EN={mandag:'Monday',tirsdag:'Tuesday',onsdag:'Wednesday',torsdag:'Thursday',fredag:'Friday',lørdag:'Saturday',søndag:'Sunday'};
const MON_I=n=>MON.indexOf(n.toLowerCase());
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const DATE_RE=/(?:(mandag|tirsdag|onsdag|torsdag|fredag|lørdag|søndag) )?(\d{1,2})\. (januar|februar|marts|april|maj|juni|juli|august|september|oktober|november|december)( \d{4})?/gi;
const DATE_T=new RegExp(DATE_RE.source,'i');
const enDates=s=>s.replace(DATE_RE,(m,wd,d,mo,y)=>(wd?DAY_EN[wd.toLowerCase()]+' ':'')+d+' '+MON_EN[MON_I(mo)]+(y||''));
/*ENR<*/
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
];/*>ENR*/
const norm=s=>s.replace(/\s+/g,' ').trim();
function tr(s){
 const k=norm(s);if(!k)return null;
 if(Object.prototype.hasOwnProperty.call(EN,k))return EN[k];
 for(const [re,f] of ENR){const m=k.match(re);if(m)return f(...m)}
 if(DATE_T.test(k)){const d=enDates(k);if(d!==k){const r=tr(d);return r!=null?r:d}}
 return null;
}
const ORIG=new WeakMap(),DONE=new WeakMap();
const skipT=el=>!el||!!el.closest('script,style,.admw,#odl,.notr,[contenteditable]');
const ATTRS=['placeholder','aria-label','title','alt'];
function trText(n){
 const v=n.nodeValue;
 if(DONE.get(n)===v)return;
 if(!/[a-zA-ZæøåÆØÅ]/.test(v)||skipT(n.parentElement))return;
 ORIG.set(n,v);const e=tr(v);
 if(e==null){DONE.delete(n);return}
 const out=v.match(/^\s*/)[0]+e+v.match(/\s*$/)[0];DONE.set(n,out);n.nodeValue=out;
}
function trAttrs(el){
 if(skipT(el))return;let o=ORIG.get(el);
 for(const a of ATTRS){const v=el.getAttribute&&el.getAttribute(a);if(!v)continue;
  if(o&&o['_'+a]===v)continue;const e=tr(v);if(e==null)continue;
  if(!o){o={};ORIG.set(el,o)}o[a]=v;o['_'+a]=e;el.setAttribute(a,e)}
}
function trTree(root){
 if(root.nodeType==3){trText(root);return}
 if(root.nodeType!=1&&root.nodeType!=9&&root.nodeType!=11)return;
 if(root.nodeType==1){if(skipT(root))return;trAttrs(root)}
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:n=>n.nodeType==1&&n.matches('script,style,.admw,#odl,.notr')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 let n;while((n=w.nextNode()))n.nodeType==3?trText(n):trAttrs(n);
}
function untrTree(root){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let n;
 while((n=w.nextNode())){const o=ORIG.get(n);if(!o)continue;
  if(n.nodeType==3){if(DONE.get(n)===n.nodeValue)n.nodeValue=o;DONE.delete(n)}
  else{for(const a of ATTRS)if(o[a]!=null&&n.getAttribute(a)===o['_'+a])n.setAttribute(a,o[a]);ORIG.delete(n)}}
}
let trObs=null,trTitle=null;
function trStart(){
 if(trObs)return;
 trObs=new MutationObserver(ms=>{if(LANG!='en')return;for(const m of ms){
  if(m.type=='childList')m.addedNodes.forEach(trTree);
  else if(m.type=='characterData')trText(m.target);
  else if(m.type=='attributes')trAttrs(m.target)}});
 trObs.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
}
/* the Danish title made for Google (seoApply) is translated from the page's own title */
var SEO_T0='',SEO_T1='';
function trDocTitle(){if(LANG!='en')return;const cur=document.title;if(trTitle===cur)return;const t0=cur===SEO_T1&&SEO_T0?SEO_T0:cur;const m=t0.match(/^(.*) \| (Blomsterhuset)$/);
 const e=m?(tr(m[1])||m[1])+' | '+m[2]:(tr(t0)||t0);trTitle=e;if(e!==cur)document.title=e}
new MutationObserver(trDocTitle).observe(document.querySelector('title'),{childList:true,characterData:true,subtree:true});
function setLang(l){
 LANG=l=='en'?'en':'da';try{localStorage.setItem('bh-lang',LANG)}catch(_){}
 document.documentElement.lang=LANG;
 $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang==LANG)));
 if(LANG=='en'){trStart();trTree(document.body);trDocTitle()}
 else{untrTree(document.body);route()}
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.lang button');if(!b)return;if(b.dataset.lang!=LANG)setLang(b.dataset.lang)});

/* ---------- theme: dark or light. Remembered when the customer picks one, otherwise the phone decides */
let THEME=document.documentElement.getAttribute('data-theme')||'dark';
function themeUi(){
 $$('.thm').forEach(b=>b.setAttribute('aria-label',THEME=='dark'?'Skift til lyst tema':'Skift til mørkt tema'));
 $$('[data-theme-set]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeSet==THEME)));
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=THEME=='light'?'#f8f5ef':'#0b1813';
}
function setTheme(v,keep){THEME=v=='light'?'light':'dark';document.documentElement.setAttribute('data-theme',THEME);heroTrees($('.hero'));
 if(keep){try{localStorage.setItem('bh-theme',THEME)}catch(_){}}themeUi()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act=theme],[data-theme-set]');if(!b)return;
 setTheme(b.dataset.themeSet||(THEME=='dark'?'light':'dark'),true)});
try{const mq=matchMedia('(prefers-color-scheme: light)');mq.addEventListener('change',e=>{let c=null;try{c=localStorage.getItem('bh-theme')}catch(_){}if(!c)setTheme(e.matches?'light':'dark',false)})}catch(_){}
function faqPage(m){
 m.innerHTML=`<div class="wrap"><div class="phead"><div class="crumb"><a href="#/">Forside</a> / Spørgsmål</div><h1>Ofte stillede spørgsmål</h1><p>Svar om levering, betaling og afhentning. Fandt du ikke svaret, så ring til os på ${TEL}.</p></div><div class="faq">${faqList()}</div></div>`;
}

/* ---------- gifts and cards ---------- */
const dots=n=>'●'.repeat(n)+'○'.repeat(3-n);
const acard=a=>`<button type="button" class="acard rv" data-a="${a.id}"><span class="aph">${ILL(a)}</span><span class="atx"><b>${a.n}</b>${a.lvl?`<span class="lvl" aria-label="Prisniveau ${a.lvl} af 3">${dots(a.lvl)}</span>`:''}<span>${a.s}</span><em>${kr(a.p)}</em><i class="abtn">Vælg ${ARW}</i></span></button>`;
function gaverPage(m){
 m.innerHTML=`<div class="wrap"><div class="phead"><div class="crumb"><a href="#/">Forside</a> / Gaver og kort</div><h1>Gaver og kort</h1><p>Gør gaven lidt større. Kort og vin bliver leveret sammen med buketten.</p></div>
 <section class="adsec"><h2 class="adh">Kort</h2><p class="adi">Vi skriver din hilsen i hånden. Selve hilsenen skriver du i kassen.</p><div class="adg">${ADD.filter(a=>a.g=='kort').map(acard).join('')}</div></section>
 <section class="adsec"><h2 class="adh">Vin</h2><p class="adi">Vælg først, hvor meget vinen må koste. Bagefter vælger du rød, hvid, bobler eller rosé.</p><div class="adg">${ADD.filter(a=>a.g=='vin').map(acard).join('')}</div></section>
 <p class="adn">Vi sælger kun vin til personer over 18 år.</p></div>`;
 $$('.acard',m).forEach(b=>b.addEventListener('click',()=>openAdd(b.dataset.a)));
 document.title='Gaver og kort | Blomsterhuset';
}
function openAdd(id){
 const a=addon(id),d=$('#adl');let opt=a.o?'':null,q=1;
 d.innerHTML=`<div class="adh2"><span class="aph">${ILL(a)}</span><div><h3 id="adt">${a.n}</h3><p>${kr(a.p)} ${a.g=='vin'?'pr. flaske':'pr. stk.'}</p></div></div>
 ${a.o?`<p class="olab">${a.ol}</p><div class="segs">${a.o.map(o=>`<button type="button" class="seg" aria-pressed="false" data-o="${o}">${o}</button>`).join('')}</div>`:''}
 <p class="olab">Antal</p><div class="qty"><button type="button" data-q="-1" aria-label="Færre">−</button><b id="aq">1</b><button type="button" data-q="1" aria-label="Flere">+</button></div>
 <p class="awarn" id="aw" hidden>Vælg først ${a.g=='vin'?'hvilken slags vin du vil have':'et motiv'}.</p>
 <div class="dlb"><button type="button" class="btn cream" id="aok">Læg i kurven, <span id="atot">${kr(a.p)}</span></button><button type="button" class="btn ghost" id="acx">Fortryd</button></div>`;
 const tot=()=>{$('#aq').textContent=q;$('#atot').textContent=kr(a.p*q)};
 $$('.seg',d).forEach(b=>b.addEventListener('click',()=>{opt=b.dataset.o;$$('.seg',d).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#aw').hidden=true}));
 $$('.qty button',d).forEach(b=>b.addEventListener('click',()=>{q=Math.max(1,Math.min(24,q+ +b.dataset.q));tot()}));
 $('#acx').onclick=()=>d.close();
 $('#aok').onclick=()=>{if(a.o&&!opt){$('#aw').hidden=false;return}d.close();addGift(a.id,opt,q)};
 d.showModal();
}
$('#adl').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
function addGift(id,opt,q){
 const a=addon(id),l=cart.find(x=>x.id==id&&x.opt==opt);l?l.qty+=q:cart.push({id,opt,qty:q});upd();
 $('#dli').src=a.img?IMG[a.img]:svgUrl(ILLS[a.ill]);$('#dn').textContent=[a.n,opt&&opt.toLowerCase(),q+' stk.'].filter(Boolean).join(', ');$('#dlx').hidden=true;$('#dlw').hidden=true;$('#dl').showModal();
}
function add(id,band){
 const key=JSON.stringify(band||null),l=cart.find(x=>x.id==id&&JSON.stringify(x.band||null)==key);l?l.qty++:cart.push(band?{id,qty:1,band}:{id,qty:1});upd();
 const p=prod(id);$('#dli').src=IMG[p.im[0]];$('#dn').textContent=p.n+(band?', med sørgebånd':'')+', '+kr(p.p+(band?BAND_P:0));$('#dlx').hidden=false;$('#dlw').hidden=p.c!='bryllup';$('#dl').showModal();
}
$('#dlc').addEventListener('click',()=>$('#dl').close());
$('#dlgo').addEventListener('click',()=>$('#dl').close());
$('#dl').addEventListener('click',e=>{if(e.target===e.currentTarget||e.target.closest('#dlx a,#dlw'))e.currentTarget.close()});


/* ---------- week calendar: one week at a time, week number on top, date on every day ---------- */
const DAYN=['Mandag','Tirsdag','Onsdag','Torsdag','Fredag','Lørdag','Søndag'],DAYS=['Man','Tir','Ons','Tor','Fre','Lør','Søn'],MONS=['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'];
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pYmd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const monday=d=>addD(d,-((d.getDay()+6)%7));
const isoWeek=d=>{const th=addD(d,3-((d.getDay()+6)%7)),j4=new Date(th.getFullYear(),0,4);return 1+Math.round((th-monday(j4))/6048e5)};
const longDate=s=>{if(!s)return '';const d=pYmd(s);return DAYN[(d.getDay()+6)%7].toLowerCase()+' '+d.getDate()+'. '+MON[d.getMonth()]};
const CHL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',CHR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
function takMulti(m,o){const n=o.parts.length,cap=t=>t[0].toUpperCase()+t.slice(1);
 const tot=o.parts.reduce((a,x)=>a+x.items.reduce((s,i)=>s+i.p,0)+x.fee,0);
 m.innerHTML=`<div class="wrap"><div class="receipt">
  <div class="rok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
  <h1>Tak for din bestilling!</h1>
  <p class="rno">Dine ordrenumre er <b>${o.parts.map(x=>x.no).join(', ')}</b></p>
  <p class="rmail">Betalingen er godkendt, og vi har sendt en bekræftelse til <b>${esc(o.mail)}</b>.</p>
  <div class="rbox">${o.parts.map((x,i)=>`
   <h2>Buket ${i+1} af ${n} (${x.no})</h2>
   ${x.items.map(it=>`<div class="rl"><span>${it.q} x ${esc(it.n)}${it.s?', '+esc(it.s):''}</span><b>${kr(it.p)}</b></div>`).join('')}
   <div class="rl"><span>Levering${x.z?', zone '+x.z:''}</span><b>${kr(x.fee)}</b></div>
   <p>${cap(longDate(x.date))}${x.cer?', i god tid før bisættelsen kl. '+esc(x.cer.tid):x.slot?' mellem kl. '+x.slot.replace('-',' og '):''}.</p>
   <p>Til ${esc(x.to)}</p>${x.cer?`<p>Afdøde: ${esc(x.cer.an)}</p>`:''}${x.card?`<p>Kort: "${esc(x.card)}"</p>`:''}`).join('')}
   <div class="rl rt"><span>I alt, betalt med MobilePay</span><b>${kr(tot)}</b></div>
  </div>
  <p class="rhelp">Har du spørgsmål til din bestilling, så ring til os på ${TEL}. Husk dit ordrenummer.</p>
  <div class="cta"><a class="btn ink" href="#/">Til forsiden ${ARW}</a><button class="btn ghost" type="button" id="prt">Udskriv</button></div>
  <p class="rproto">Prototype: Der bliver ikke sendt en mail. Ordrerne kan ses på admin-siden.</p>
 </div></div>`;
 $('#prt').onclick=()=>{try{print()}catch(_){}};
 document.title='Tak for din bestilling | Blomsterhuset';
}
function weekCal(host,input,onPick,full){
 const today=NOW(),first=addD(today,1),minW=monday(first),maxW=addD(minW,7*16);
 let wk=input.value?monday(pYmd(input.value)):minW;
 const need=()=>input.setCustomValidity(input.value?'':'Vælg en dag i kalenderen');
 host.redraw=()=>draw();
 host.show=()=>{wk=input.value?monday(pYmd(input.value)):minW;need();draw()};
 function draw(){
  const ds=[0,1,2,3,4,5,6].map(i=>addD(wk,i)),a=ds[0],z=ds[6];let anyFull=false;
  host.innerHTML=`<div class="wkh"><button type="button" class="wkn" data-d="-1" aria-label="Forrige uge"${wk<=minW?' disabled':''}>${CHL}</button>
  <div class="wkt"><b>Uge ${isoWeek(wk)}</b><span>${a.getDate()}. ${MON[a.getMonth()]} - ${z.getDate()}. ${MON[z.getMonth()]} ${z.getFullYear()}</span></div>
  <button type="button" class="wkn" data-d="1" aria-label="Næste uge"${wk>=maxW?' disabled':''}>${CHR}</button></div>
  <div class="wkd">${ds.map((d,i)=>{const v=ymd(d),fu=!!(full&&d>=first&&full(v)),off=d<first||fu,on=v==input.value&&!fu,tag=fu?'Fuldt':+d==+today?'I dag':(+d==+first?'I morgen':'');if(fu)anyFull=true;
   return `<button type="button" class="wkday${on?' on':''}${fu?' full':''}" data-v="${v}"${off?' disabled':''} aria-pressed="${on}" aria-label="${DAYN[i]} ${d.getDate()}. ${MON[d.getMonth()]}${fu?', fuldt booket':off?', kan ikke vælges':''}"><span class="dn">${DAYS[i]}</span><b>${d.getDate()}</b><span class="mo">${MONS[d.getMonth()]}</span>${tag?`<i>${tag}</i>`:''}</button>`}).join('')}</div>
  <p class="wksel">${input.value?'Du har valgt <b>'+longDate(input.value)+'</b>':'Tryk på den dag, du vil have buketten.'}</p>`;
  if(anyFull)host.insertAdjacentHTML('beforeend',`<p class="wkfull">Dage med <b>Fuldt</b> er fuldt booket. Ring til os på ${TEL}, så ser vi, hvad vi kan gøre.</p>`);
 }
 host.addEventListener('click',e=>{
  const n=e.target.closest('.wkn');if(n&&!n.disabled){wk=addD(wk,7*+n.dataset.d);draw();return}
  const b=e.target.closest('.wkday');if(b&&!b.disabled){input.value=b.dataset.v;need();draw();onPick&&onPick();input.dispatchEvent(new Event('input',{bubbles:true}))}
 });
 need();draw();
}
function kasse(m){if(SERVER)srvDays();
 if(!cart.length){m.innerHTML=`<div class="wrap"><div class="phead"><div class="crumb"><a href="#/">Forside</a> / Kurv</div><h1>Kurven er tom</h1><p>Vælg en buket for at komme i gang.</p></div><a class="btn cream" href="#/buketter">Se buketterne ${ARW}</a></div>`;return}
 m.innerHTML=`<div class="wrap"><div class="phead" style="padding-bottom:30px"><div class="crumb"><a href="#/">Forside</a> / Kasse</div><h1>Færdiggør køb</h1></div>
<form id="f" class="co" novalidate><div class="co-form">
<fieldset class="panel"><legend>Din kurv</legend><div class="cl" id="cl"></div><div class="warn" id="w0" hidden>Kort og vin bliver leveret sammen med en buket. Vælg også en buket. <a href="#/buketter">Se buketterne</a></div><p class="note2" style="margin-top:12px"><a href="#/gaver" style="color:var(--em2);font-weight:600">Tilføj kort eller vin</a></p></fieldset>
<fieldset class="panel"><legend>Levering eller afhentning</legend><div class="opt">
<label><input type="radio" name="md" value="lev" checked><div>Levering<span>Vi kører buketten ud til modtageren.</span></div></label>
<label><input type="radio" name="md" value="afh"><div>Afhentning i butikken<span>Holmbladsgade 11. Hent den i vores åbningstid.</span></div></label></div></fieldset>
<fieldset class="panel"><legend>Dine oplysninger</legend>
<label class="l" for="sn">Dit navn</label><input type="text" id="sn" name="sn" autocomplete="name" required>
<div class="row2"><div><label class="l" for="se">E-mail (til ordrebekræftelse)</label><input type="email" id="se" name="se" autocomplete="email" required></div>
<div><label class="l" for="st">Dit mobilnummer</label><input type="tel" id="st" name="st" autocomplete="tel" required></div></div>
<div id="agew" hidden><div class="ch"><input type="checkbox" id="age" name="age" disabled><label for="age">Jeg er fyldt 18 år</label></div><p class="note2">Du har vin i kurven. Vi sælger kun vin til personer over 18 år.</p></div></fieldset>
<fieldset class="panel" id="ap" hidden><legend>Afhentningsdag</legend>
<div class="l lb">Vælg dag</div><div class="wkwrap"><div class="wk" id="acal"></div><input class="vh" type="text" id="ad" name="ad" required tabindex="-1" aria-hidden="true"></div>
<p class="note2">Vi har åbent ${HTXT}. Bestil senest dagen før. Skal det gå hurtigere, så ring til os på ${TEL}.</p></fieldset>
<div id="dv">
<fieldset class="panel" id="mp" hidden><legend>Hvem skal have buketterne?</legend>
<p class="note2" style="margin-top:0">Du har flere buketter i kurven. Skal de til den samme person, eller til forskellige personer?</p>
<div class="opt"><label><input type="radio" name="mr" value="1" required><div>Alle til den samme person<span>Vi leverer buketterne sammen til én adresse.</span></div></label>
<label><input type="radio" name="mr" value="n"><div>Til forskellige personer<span>Du skriver modtager, adresse og dag for hver buket. Hver buket bliver sin egen levering.</span></div></label></div></fieldset>
<fieldset class="panel" id="mtabs" hidden><legend id="mth">Buket 1</legend>
<p class="note2" style="margin-top:0">Udfyld modtager, dag og kort for hver buket. Tryk på en buket for at skifte.</p>
<div class="mtl" id="mtl" role="group" aria-label="Buketter"></div>
<div id="mta" hidden><div class="l lb">Hvilken buket skal kort og vin følge med?</div><div id="mtal"></div></div></fieldset>
<fieldset class="panel" id="cerp" hidden><legend>Bårebuket</legend>
<div class="l lb" style="margin-top:0">Hvor skal buketten hen?</div>
<div class="opt"><label><input type="radio" name="ct" value="cer" required><div>Til en bisættelse eller begravelse<span>Vi leverer buketten i kirken eller kapellet i god tid før ceremonien.</span></div></label>
<label><input type="radio" name="ct" value="adr"><div>Til en adresse<span>For eksempel til de pårørende eller til et hjem.</span></div></label></div>
<div id="cerf" hidden><label class="l" for="an">Afdødes navn</label><input type="text" id="an" name="an" required>
<label class="l" for="kk">Kirke eller kapel</label><input type="text" id="kk" name="kk" placeholder="fx Sundby Kirke" required>
<label class="l" for="ctid">Tidspunkt for bisættelsen</label><select id="ctid" name="ctid" required><option value="">Vælg tidspunkt</option>${Array.from({length:17},(_,i)=>`<option>${String(9+Math.floor(i/2)).padStart(2,'0')}:${i%2?'30':'00'}</option>`).join('')}</select>
<p class="note2">Vælg dagen for bisættelsen i kalenderen, og skriv kirkens adresse herunder.</p></div></fieldset>
<fieldset class="panel"><legend id="rlg">Modtager</legend>
<div data-nocer><label class="l" for="rn">Modtagerens navn</label><input type="text" id="rn" name="rn" required></div>
<label class="l" for="ra">Vej og husnummer</label><input type="text" id="ra" name="ra" autocomplete="street-address" required>
<div class="row2" data-nocer><div><label class="l" for="re">Etage og dør</label><input type="text" id="re" name="re" placeholder="fx st. tv eller 2. th" required></div>
<div><label class="l" for="rk">Navn på dørklokken</label><input type="text" id="rk" name="rk"></div></div>
<div class="row2"><div><label class="l" for="rp">Postnummer</label><input type="text" id="rp" name="rp" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required></div>
<div><label class="l" for="rb">By</label><input type="text" id="rb" name="rb" required></div></div>
<p class="zinfo" id="zi" hidden></p>
<div data-nocer><label class="l" for="rt">Adressen er</label><select id="rt" name="rt"><option value="Bolig">Bolig</option><option value="Arbejdsplads">Arbejdsplads</option><option value="Hospital eller plejehjem">Hospital eller plejehjem</option><option value="Kirke eller kapel">Kirke eller kapel</option><option value="Andet">Andet</option></select></div>
<div data-nocer><label class="l" for="rm">Modtagerens mobilnummer</label><input type="tel" id="rm" name="rm" required>
<p class="note2">Skriv modtagerens nummer, ikke dit eget. Vi ringer kun, hvis vi har svært ved at finde frem til modtageren.</p>
<div class="ch"><input type="checkbox" id="ru" name="ru"><label for="ru">Jeg kender ikke nummeret</label></div>
<div class="warn" id="w1" hidden>Uden modtagerens nummer kan det blive svært at aflevere buketten. Vi gør vores bedste for at finde frem, men vi kan ikke love, at leveringen lykkes.</div>
<div class="warn" id="w2" hidden>Det er samme nummer som dit eget. Er det modtagerens?</div></div></fieldset>
<fieldset class="panel"><legend id="dlg">Leveringsdag og tidsrum</legend>
<div class="l lb" id="ddl">Vælg dag</div><div class="wkwrap"><div class="wk" id="dcal"></div><input class="vh" type="text" id="dd" name="dd" required tabindex="-1" aria-hidden="true"></div>
<p class="note2">Bestil senest dagen før. Skal det gå hurtigere, så ring til os på ${TEL}, så ser vi, om vi kan nå det.</p>
<div data-nocer><div class="l lb">Vælg tidsrum</div>
<div class="opt slots" style="margin-top:0"><label><input type="radio" name="sl" value="10-12" required>10-12</label><label><input type="radio" name="sl" value="12-15">12-15</label><label><input type="radio" name="sl" value="15-18">15-18</label></div></div></fieldset>
<fieldset class="panel" data-nocer><legend>Hvis ingen åbner døren</legend><div class="opt">
<label><input type="radio" name="dr" value="Stil den ved døren" required><div>Stil den ved døren<span>Vi ringer altid på først og prøver at give den personligt. Hvis ingen åbner, stiller vi buketten forsvarligt ved indgangen.</span></div></label>
<label><input type="radio" name="dr" value="Tag den med tilbage til butikken"><div>Tag den med tilbage til butikken<span>Vi opbevarer buketten kølig hos os på Holmbladsgade 11, og du eller modtageren kan hente den, når det passer. Vi giver besked.</span></div></label></div>
<p class="note2">Friske blomster tåler ikke at stå længe ude i frost eller sol, så vælg det der passer til modtageren.</p>
<label class="l" for="ri">Besked til chaufføren (valgfri)</label><input type="text" id="ri" name="ri" placeholder="fx ring på nederste klokke"></fieldset>
</div>
<fieldset class="panel"><legend id="klg">Kort til buketten</legend>
<p class="note2" id="khand" hidden>Du har valgt et håndskrevet kort. Skriv din hilsen her, så skriver vi den i hånden.</p>
<div class="ch"><input type="checkbox" id="kc" name="kc"><label for="kc">Ja, tilføj et kort</label></div>
<div id="kb" hidden><label class="l" for="kt">Skriv din besked</label><textarea id="kt" name="kt" maxlength="200"></textarea>
<p class="note2"><span id="kn">0</span> af 200 tegn</p>
<div class="ch"><input type="checkbox" id="ks" name="ks"><label for="ks">Skriv mit navn på kortet</label></div></div></fieldset>
</div>
<aside class="side"><h2>Din bestilling</h2><div class="sm" id="sm"></div>
<div class="tot"><span>I alt</span><b id="tt"></b></div><p class="note2" id="tn" style="color:var(--mut)"></p>
<div class="ch terms"><input type="checkbox" id="terms" name="terms" required><label for="terms">Jeg har læst og accepterer <a href="#/handelsbetingelser" data-dlg="handel">handelsbetingelserne</a></label></div>
<p class="note2 tnote">Læs, hvordan vi passer på dine oplysninger, i vores <a href="#/privatliv" data-dlg="privat">privatlivspolitik</a>.</p>
<div class="errsum" id="errsum" role="alert" hidden></div><button class="pay" type="submit">Betal med MobilePay</button>
<p class="help">Brug for hjælp? Ring til os på ${TEL}</p></aside>
</form></div>`;
 const f=$('#f');
 /* several bouquets to different people: the form edits one delivery at a time; each delivery keeps its own answers */
 const PER=['ct','an','kk','ctid','rn','ra','re','rk','rp','rb','rt','rm','ru','dd','sl','dr','ri','kc','kt','ks'];
 let DLV=[],ADDU=[],cur=0,pendG=null;
 const units=()=>{const u=[];cart.forEach(l=>{if(!isAdd(l))for(let k=0;k<l.qty;k++)u.push({id:l.id,band:l.band||null})});return u};
 const aunits=()=>{const u=[],seen={};cart.forEach(l=>{if(isAdd(l))for(let k=0;k<l.qty;k++){const g=addon(l.id).g;seen[g]=(seen[g]||0)+1;u.push({id:l.id,opt:l.opt||'',k:seen[g]-1})}});return u};
 const multiAsk=()=>f.md.value=='lev'&&units().length>1;
 const multi=()=>multiAsk()&&f.elements.mr.value=='n';
 function readV(){const v={};PER.forEach(n=>{const e=f.elements[n];if(e)v[n]=e.type=='checkbox'?e.checked:e.value});return v}
 function writeV(v){v=v||{};PER.forEach(n=>{const e=f.elements[n];if(!e)return;const x=v[n];
  if(e instanceof RadioNodeList)[...e].forEach(r=>r.checked=r.value===x);else if(e.type=='checkbox')e.checked=!!x;else e.value=x==null?(n=='rt'?'Bolig':''):x});
  f.dd.setCustomValidity('');const c=$('#dcal');if(c&&c.show)c.show()}
 function rebuild(){const u=units(),au=aunits(),old=DLV,olda=ADDU;
  DLV=u.map((b,i)=>({b,v:old[i]&&old[i].b.id==b.id?old[i].v:null}));
  ADDU=au.map((a,j)=>{const o=olda[j];return Object.assign(a,{to:o&&o.id==a.id&&o.to<DLV.length?o.to:Math.min(a.k,Math.max(0,DLV.length-1))})});
  if(cur>=DLV.length){cur=0;if(multi()&&DLV[0]&&DLV[0].v)writeV(DLV[0].v)}}
 const okV=(d,v)=>{if(!v)return false;const cer=prod(d.b.id).c=='baare'&&v.ct=='cer';
  return cer?!!(v.an&&v.kk&&v.ctid&&v.ra&&v.rp&&v.rb&&v.dd):!!(v.rn&&v.ra&&v.re&&v.rp&&v.rb&&v.dd&&v.sl&&v.dr&&(v.ru||v.rm)&&(prod(d.b.id).c!='baare'||v.ct))};
 function tabs(all=true){const on=multi();$('#mtabs').hidden=!on;if(!on)return;
  $('#mth').textContent='Buket '+(cur+1)+' af '+DLV.length+': '+lname(DLV[cur].b);
  // while typing only the status under each bouquet changes; the buttons stay, so a click on them is never lost
  const bs=$$('#mtl .mtab');
  if(!all&&bs.length==DLV.length){bs.forEach((x,i)=>{x.classList.toggle('on',i==cur);x.setAttribute('aria-pressed',i==cur);x.querySelector('small').textContent=okV(DLV[i],i==cur?readV():DLV[i].v)?'Udfyldt':'Mangler oplysninger'});return}
  $('#mtl').innerHTML=DLV.map((d,i)=>`<button type="button" class="mtab${i==cur?' on':''}" data-k="${i}" aria-pressed="${i==cur}"><b>${i+1}</b><span>${esc(lname(d.b))}<small>${okV(d,i==cur?readV():d.v)?'Udfyldt':'Mangler oplysninger'}</small></span></button>`).join('');
  if(!all)return;$('#mta').hidden=!ADDU.length;
  $('#mtal').innerHTML=ADDU.map((a,j)=>`<div class="mta"><label for="mta${j}">${esc(addon(a.id).n)}${a.opt?', '+esc(a.opt.toLowerCase()):''}</label><select id="mta${j}" data-j="${j}">${DLV.map((d,i)=>`<option value="${i}"${a.to==i?' selected':''}>Buket ${i+1}: ${esc(lname(d.b))}</option>`).join('')}</select></div>`).join('')}
 function show(i,quiet){if(multi()&&DLV[cur])DLV[cur].v=readV();cur=i;writeV(DLV[i].v);mode();
  const fs=$('#mtabs');if(!quiet&&fs&&!fs.hidden)fs.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}
 function multiSwitch(){const on=multi();rebuild();
  if(on){DLV.forEach((d,i)=>{if(i==0)d.v=readV()});cur=0}
  else if(DLV[0]&&DLV[0].v&&cur!=0){writeV(DLV[0].v);cur=0}
  mode()}
 function lines(){$('#cl').innerHTML=cart.map((l,i)=>`<div class="ln"><div>${esc(lname(l))}<small>${esc(lsub(l))}</small></div><span class="q"><button type="button" data-i="${i}" data-x="-1" aria-label="Færre">-</button>${l.qty}<button type="button" data-i="${i}" data-x="1" aria-label="Flere">+</button></span><b>${kr(lp(l)*l.qty)}</b></div>`).join('');
  const hasB=cart.some(l=>!isAdd(l)),hasW=cart.some(l=>addon(l.id)&&addon(l.id).g=='vin'),hasK=cart.some(l=>addon(l.id)&&addon(l.id).g=='kort');
  $('#w0').hidden=hasB;$('button.pay').disabled=!hasB;$('#agew').hidden=!hasW;f.age.disabled=!hasW;f.age.required=hasW;
  $('#khand').hidden=!hasK;if(hasK&&!f.kc.dataset.auto){f.kc.checked=true;f.kc.dataset.auto=1;chk()}
  rebuild();sum()}
 $('#cl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const l=cart[+b.dataset.i];l.qty+=+b.dataset.x;if(l.qty<1)cart.splice(+b.dataset.i,1);upd();cart.length?(lines(),mode()):route()});
 const hasBaare=()=>(multi()&&DLV[cur]?[DLV[cur].b]:cart.filter(l=>!isAdd(l))).some(l=>prod(l.id).c=='baare');
 const isCer=()=>f.md.value=='lev'&&hasBaare()&&f.elements.ct.value=='cer';
 function mode(){const l=f.md.value=='lev';$('#dv').hidden=!l;$('#ap').hidden=l;f.querySelectorAll('#dv input,#dv select,#ad').forEach(e=>e.disabled=(e.id=='ad')?l:!l);
  const hb=l&&hasBaare(),cer=isCer();$('#cerp').hidden=!hb;$$('#cerp input[name=ct]',f).forEach(x=>x.disabled=!hb);
  $('#cerf').hidden=!cer;[f.an,f.kk,f.ctid].forEach(x=>x.disabled=!cer);
  $$('[data-nocer]',f).forEach(el=>{el.hidden=cer;if(l)$$('input,select,textarea',el).forEach(x=>x.disabled=cer)});
  const ask=multiAsk(),mu=multi(),nb=mu?' til buket '+(cur+1):'';$('#mp').hidden=!ask;$$('#mp input',f).forEach(x=>x.disabled=!ask);
  $('#rlg').textContent=(cer?'Kirkens adresse':'Modtager')+nb;$('#dlg').textContent=(cer?'Dagen for bisættelsen':'Leveringsdag og tidsrum')+nb;$('#ddl').textContent=cer?'Vælg dagen for bisættelsen':'Vælg dag';
  $('#klg').textContent='Kort til buket'+(mu?' '+(cur+1):'ten');
  tabs();chk()}
 function chk(){const l=f.md.value=='lev'&&!isCer(),u=f.ru.checked;f.rm.required=l&&!u;f.rm.disabled=!l||u;$('#w1').hidden=!(l&&u);
  const pv=f.rp.value.trim();f.rp.setCustomValidity(/^\d{4}$/.test(pv)&&!city(pv)?'Vi kender ikke postnummeret '+pv+'. Tjek, at det er rigtigt.':'');
  const dg=s=>s.replace(/\D/g,'');$('#w2').hidden=!(l&&!u&&f.rm.value&&dg(f.rm.value)==dg(f.st.value));
  $('#kb').hidden=!f.kc.checked;f.kt.disabled=f.ks.disabled=!f.kc.checked;$('#kn').textContent=f.kt.value.length;
  [f.st,f.rm].forEach(x=>x.setCustomValidity(x.value&&dg(x.value).length<8?'Skriv et telefonnummer med 8 cifre':''));
  f.se.setCustomValidity(f.se.value&&!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(f.se.value.trim())?'Skriv en rigtig e-mail, fx navn@mail.dk':'')}
 function sum(){let t=0,h='';cart.forEach(l=>{t+=lp(l)*l.qty;h+=`<p>${l.qty} x ${esc(lname(l))}${lsub(l)?', '+esc(lsubL(l)):''}: ${kr(lp(l)*l.qty)}</p>`});
  const v=n=>esc(f.elements[n].value);
  if(multi()){DLV[cur].v=readV();let fees=0,miss=false;
   DLV.forEach((d,i)=>{const x=d.v||{},cer=prod(d.b.id).c=='baare'&&x.ct=='cer',z=zone(x.rp||'');if(z)fees+=z.p;else miss=true;
    const adr=cer?[x.kk,x.ra,[x.rp,x.rb].filter(Boolean).join(' ')]:[x.rn,[x.ra,x.re].filter(Boolean).join(' '),[x.rp,x.rb].filter(Boolean).join(' ')];
    h+=`<p class="mbl"><b>Buket ${i+1}: ${esc(lname(d.b))}</b><br>${x.dd?esc(longDate(x.dd))+(cer?(x.ctid?', kl. '+esc(x.ctid):''):(x.sl?', kl. '+esc(x.sl):'')):'(vælg dag)'}${adr.filter(Boolean).length?'<br>Til '+esc(adr.filter(Boolean).join(', ')):''}</p>`;
    h+=`<p class="fee"><span>Levering${z?', zone '+z.z:''}</span><b>${z?kr(z.p):'-'}</b></p>`});
   const z=zone(f.rp.value),pv=f.rp.value.trim(),bad=/^\d{4}$/.test(pv)&&!z;$('#zi').hidden=!(z||bad);$('#zi').classList.toggle('zbad',bad);
   if(z)$('#zi').innerHTML=`Levering hertil koster <b>${kr(z.p)}</b> (zone ${z.z}: ${z.n}).`;else if(bad)$('#zi').textContent='Vi kender ikke postnummeret '+pv+'. Tjek, at det er rigtigt.';
   $('#tn').textContent=miss?'Prisen for levering kommer, når du har skrevet postnummeret for hver buket.':'';
   $('#sm').innerHTML=h;$('#tt').textContent=kr(t+fees);tabs(false);return}
  if(isCer()){
   h+=`<p><b>Til bisættelse</b> ${[longDate(f.dd.value),v('ctid')&&'kl. '+v('ctid')].filter(Boolean).join(', ')||'(vælg dag og tidspunkt)'}</p>`;
   const ca=[v('kk'),v('ra'),[v('rp'),v('rb')].filter(Boolean).join(' ')].filter(Boolean).join(', ');if(ca)h+=`<p>${ca}</p>`;
   if(v('an'))h+=`<p>Afdøde: ${v('an')}</p>`;
  }else if(f.md.value=='lev'){
   const adr=[v('rn'),[v('ra'),v('re')].filter(Boolean).join(' '),[v('rp'),v('rb')].filter(Boolean).join(' ')].filter(Boolean).join(', ');
   h+=`<p><b>Levering</b> ${[longDate(f.dd.value),v('sl')&&'kl. '+v('sl')].filter(Boolean).join(', ')||'(vælg dag og tidsrum)'}</p>`;
   if(adr)h+=`<p>Til ${adr}</p>`;
   const mob=f.ru.checked?'ukendt':v('rm');if(mob)h+=`<p>Modtagerens mobil: ${mob}</p>`;
   if(v('dr'))h+=`<p>Hvis ingen åbner: ${v('dr').toLowerCase()}</p>`;
  }else h+=`<p><b>Afhentning</b> i butikken ${longDate(f.ad.value)||'(vælg dag)'}</p>`;
  if(f.kc.checked)h+=`<p>Kort: ${v('kt')}${f.ks.checked?' (med dit navn)':''}</p>`;
  const lev=f.md.value=='lev',z=lev?zone(f.rp.value):null,fee=z?z.p:0;
  h+=lev?`<p class="fee"><span>Levering${z?', zone '+z.z:''}</span><b>${z?kr(z.p):'-'}</b></p>`:`<p class="fee"><span>Afhentning</span><b>0 kr.</b></p>`;
  const pv=f.rp.value.trim(),bad=lev&&/^\d{4}$/.test(pv)&&!z;$('#zi').hidden=!(z||bad);$('#zi').classList.toggle('zbad',bad);
  if(z)$('#zi').innerHTML=`Levering hertil koster <b>${kr(z.p)}</b> (zone ${z.z}: ${z.n}).`;else if(bad)$('#zi').textContent='Vi kender ikke postnummeret '+pv+'. Tjek, at det er rigtigt.';
  $('#tn').textContent=lev&&!z?'Prisen for levering kommer, når du har skrevet postnummeret.':'';
  $('#sm').innerHTML=h;$('#tt').textContent=kr(t+fee)}
 /* what is missing gets a red frame, a red circle on the step number and a short message under it */
 let tried=false;
 const ERR={mr:'Vælg, om buketterne skal til den samme person',terms:'Sæt flueben for at acceptere handelsbetingelserne',ct:'Vælg hvor buketten skal hen',ctid:'Vælg tidspunktet for bisættelsen',sl:'Vælg et tidsrum',dr:'Vælg hvad vi skal gøre, hvis ingen åbner døren',dd:'Vælg en dag i kalenderen',ad:'Vælg en dag i kalenderen',age:'Sæt flueben for at bekræfte, at du er fyldt 18 år'};
 const ERRI='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 16.5v.5"/></svg>';
 function msgFor(x){
  if(x.validationMessage==MSGFULL)return MSGFULL;
  if(ERR[x.name])return ERR[x.name];
  if(x.validity.valueMissing)return 'Udfyld dette felt';
  if(x.type=='email')return 'Skriv en rigtig e-mail, fx navn@mail.dk';
  if(x.name=='rp')return x.validity.customError?x.validationMessage:'Skriv et postnummer med 4 cifre';
  return x.validationMessage||'Udfyld dette felt';
 }
 function holder(x){return x.type=='radio'?x.closest('.opt'):x.classList.contains('vh')?x.closest('.wkwrap').querySelector('.wk'):x.type=='checkbox'?x.closest('.ch'):x}
 function mark(go){
  $$('.err',f).forEach(e=>e.remove());$$('.bad',f).forEach(e=>e.classList.remove('bad'));$$('.has-bad',f).forEach(e=>e.classList.remove('has-bad'));
  const seen=new Set(),bad=[];
  [...f.elements].forEach(x=>{if(!x.willValidate||x.checkValidity())return;const h=holder(x);if(!h||seen.has(h))return;seen.add(h);bad.push([x,h])});
  bad.forEach(([x,h])=>{h.classList.add('bad');const m=document.createElement('p');m.className='err';m.innerHTML=ERRI+'<span>'+msgFor(x)+'</span>';h.after(m);const fs=h.closest('fieldset.panel');if(fs)fs.classList.add('has-bad')});
  const s=$('#errsum');s.hidden=!bad.length;
  if(bad.length)s.innerHTML=ERRI+`<span>${bad.length==1?'Der mangler 1 oplysning.':'Der mangler '+bad.length+' oplysninger.'} Vi har markeret ${bad.length==1?'den':'dem'} med rødt.</span>`;
  if(go&&bad.length){const [x,h]=bad[0];h.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});if(x.type!='radio'&&!x.classList.contains('vh'))setTimeout(()=>x.focus({preventScroll:true}),reduce?0:450)}
  return !bad.length;
 }
 f.addEventListener('input',()=>{chk();sum();if(tried)mark(false)});f.addEventListener('change',e=>{
  if(e.target.dataset.j!=null){ADDU[+e.target.dataset.j].to=+e.target.value;sum();return}
  if(e.target.name=='mr')multiSwitch();else if(e.target.name=='md'||e.target.name=='ct')mode();chk();sum();if(tried)mark(false)});
 $('#mtl').addEventListener('click',e=>{const b=e.target.closest('.mtab');if(b&&+b.dataset.k!==cur){show(+b.dataset.k);sum();if(tried)mark(false)}});
 let pend=null;
 /* several deliveries: check each one, then make one order per bouquet; they are paid together */
 function sendMulti(){
  DLV[cur].v=readV();const cnt={},ex=null;
  for(let i=0;i<DLV.length;i++){show(i,true);const d=f.dd.value;
   if(d&&(dayFull(d,ex)||(!SERVER||SRV.adm)&&bookedOn(d,ex)+(cnt[d]||0)>=capFor(d)))f.dd.setCustomValidity(MSGFULL);
   if(!mark(true)){sum();return}
   if(d)cnt[d]=(cnt[d]||0)+1}
  sum();
  const val=n=>f.elements[n].value.trim();
  const dl=DLV.map((d,i)=>{const v=d.v,cer=prod(d.b.id).c=='baare'&&v.ct=='cer',z=zone(v.rp);
   const adds={};ADDU.filter(a=>a.to==i).forEach(a=>{const k=a.id+'|'+a.opt;adds[k]=adds[k]||{id:a.id,opt:a.opt,qty:0,band:null};adds[k].qty++});
   const ls=[{id:d.b.id,qty:1,opt:'',band:d.b.band||null},...Object.values(adds)];
   const rec=cer?{n:'',a:v.ra.trim(),e:'',k:'',pc:v.rp.trim(),by:v.rb.trim(),typ:'Kirke eller kapel',t:'',unk:false}
    :{n:v.rn.trim(),a:v.ra.trim(),e:v.re.trim(),k:v.rk.trim(),pc:v.rp.trim(),by:v.rb.trim(),typ:v.rt,t:v.ru?'':v.rm.trim(),unk:!!v.ru};
   return {type:cer?'cer':'lev',date:v.dd,slot:cer?'':v.sl,rec,door:cer?'':v.dr,note:cer?'':v.ri.trim(),card:v.kc?{t:v.kt.trim(),name:!!v.ks}:null,
    cer:cer?{an:v.an.trim(),kk:v.kk.trim(),tid:v.ctid}:null,lines:ls,items:ls.map(l=>({n:lname(l),s:lsubL(l),q:l.qty,p:lp(l)*l.qty})),fee:z?z.p:0,zone:z?z.z:null}});
  const toS=d=>d.type=='cer'?[d.cer.kk,d.rec.a,d.rec.pc+' '+d.rec.by].join(', '):[d.rec.n,[d.rec.a,d.rec.e].filter(Boolean).join(' '),d.rec.pc+' '+d.rec.by].join(', ');
  const total=dl.reduce((a,d)=>a+d.items.reduce((x,y)=>x+y.p,0)+d.fee,0);
  LAST={no:'',mail:val('se'),parts:dl.map(d=>({no:'',items:d.items,fee:d.fee,z:d.zone,lev:true,date:d.date,slot:d.slot,cer:d.cer,card:d.card?d.card.t:'',to:toS(d)}))};
  const sender={n:val('sn'),e:val('se'),t:val('st')},done=()=>{try{localStorage.setItem('bh-last',JSON.stringify(LAST))}catch(_){}cart.length=0;upd();go('#/tak')};
  if(SERVER){payLiveMulti(f,{lang:LANG,sender,age:!!(f.age&&f.age.checked),deliveries:dl.map(d=>({type:d.type,date:d.date,slot:d.slot,rec:d.rec,door:d.door,note:d.note,card:d.card,cer:d.cer,lines:d.lines}))},
   day=>{const i=dl.findIndex(d=>d.date==day);if(i>=0){show(i);f.dd.setCustomValidity(MSGFULL);mark(true)}},done);return}
  dbLoad();if(pendG)DB.orders=DB.orders.filter(o=>!(pendG.includes(o.id)&&o.pay=='pending'));
  const ids=dl.map(()=>nextNo()),ts=new Date().toISOString();
  dl.forEach((d,i)=>DB.orders.push({id:ids[i],ts,pay:'pending',paidAt:null,st:'ny',type:d.type,date:d.date,slot:d.slot,sender,rec:d.rec,door:d.door,note:d.note,
   card:d.card,cer:d.cer,items:d.items,fee:d.fee,zone:d.zone,grp:ids[0],grpN:i+1,grpOf:dl.length}));
  dbSave();pendG=ids;LAST.no=ids[0];LAST.parts.forEach((x,i)=>x.no=ids[i]);
  paySim(total,res=>{const es=$('#errsum'),os=ids.map(id=>DB.orders.find(x=>x.id==id)).filter(Boolean);
   if(res=='ok'){const at=new Date().toISOString();os.forEach(o=>{o.pay='paid';o.paidAt=at;o.inv=nextInv()});dbSave();pendG=null;done();return}
   if(res=='no'){os.forEach(o=>o.pay='failed');dbSave();pendG=null}
   es.hidden=false;es.innerHTML=ICO_ERR+'<span>'+(res=='no'?'Betalingen blev afvist, og du er ikke blevet trukket. Prøv igen, eller ring til os på '+TEL+'.':'Betalingen er ikke gennemført. Tryk på "Betal med MobilePay" for at prøve igen.')+'</span>';
   es.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})})}
 onSend(f,()=>{tried=true;if(multi()){sendMulti();return}
  const ex=pend&&pend.id,fd=f.md.value=='lev'&&f.dd.value&&dayFull(f.dd.value,ex),fa=f.md.value=='afh'&&f.ad.value&&pickCounts()&&dayFull(f.ad.value,ex);
  if(fd)f.dd.setCustomValidity(MSGFULL);if(fa)f.ad.setCustomValidity(MSGFULL);
  if(!mark(true))return;
  const lev=f.md.value=='lev',cer=isCer(),z=lev?zone(f.rp.value):null,val=n=>f.elements[n].value.trim();
  const items=cart.map(l=>({n:lname(l),s:lsubL(l),q:l.qty,p:lp(l)*l.qty}));
  LAST={no:'BH-'+String(Date.now()).slice(-6),items,sub:items.reduce((a,b)=>a+b.p,0),fee:z?z.p:0,z:z&&z.z,lev,
   date:lev?f.dd.value:f.ad.value,slot:lev&&!cer?f.elements.sl.value:'',cer:cer?{an:val('an'),tid:val('ctid')}:null,mail:val('se'),card:f.kc.checked?val('kt'):'',
   to:cer?[val('kk'),val('ra'),[val('rp'),val('rb')].filter(Boolean).join(' ')].filter(Boolean).join(', '):lev?[val('rn'),[val('ra'),val('re')].filter(Boolean).join(' '),[val('rp'),val('rb')].filter(Boolean).join(' ')].filter(Boolean).join(', '):''};
  if(SERVER){payLive(f,cer,lev,z,val);return}
  /* the order is saved as 'afventer betaling'. It only becomes 'betalt' when the payment is approved
     (in the real version: when MobilePay tells our server, not when the customer sees the thank-you page) */
  dbLoad();if(pend&&pend.pay=='pending')DB.orders=DB.orders.filter(o=>o.id!==pend.id);
  pend={id:pend&&pend.pay=='pending'?pend.id:nextNo(),ts:new Date().toISOString(),pay:'pending',paidAt:null,st:'ny',type:cer?'cer':lev?'lev':'afh',
   date:LAST.date,slot:LAST.slot,sender:{n:val('sn'),e:val('se'),t:val('st')},
   rec:lev?{n:cer?'':val('rn'),a:val('ra'),e:cer?'':val('re'),k:cer?'':val('rk'),pc:val('rp'),by:val('rb'),typ:cer?'Kirke eller kapel':val('rt'),t:cer||f.ru.checked?'':val('rm'),unk:!cer&&f.ru.checked}:null,
   door:lev&&!cer?val('dr'):'',note:lev&&!cer?val('ri'):'',card:f.kc.checked?{t:val('kt'),name:f.ks.checked}:null,
   cer:cer?{an:val('an'),kk:val('kk'),tid:val('ctid')}:null,items:LAST.items.map(i=>Object.assign({},i)),fee:LAST.fee,zone:LAST.z||null};
  DB.orders.push(pend);dbSave();LAST.no=pend.id;
  paySim(LAST.sub+LAST.fee,res=>{
   const o=DB.orders.find(x=>x.id==pend.id),es=$('#errsum');
   if(res=='ok'){o.pay='paid';o.paidAt=new Date().toISOString();o.inv=nextInv();dbSave();pend=null;
    try{localStorage.setItem('bh-last',JSON.stringify(LAST))}catch(_){}
    cart.length=0;upd();go('#/tak');return}
   if(res=='no'){o.pay='failed';dbSave();pend=null}
   es.hidden=false;es.innerHTML=ICO_ERR+'<span>'+(res=='no'?'Betalingen blev afvist, og du er ikke blevet trukket. Prøv igen, eller ring til os på '+TEL+'.':'Betalingen er ikke gennemført. Tryk på "Betal med MobilePay" for at prøve igen.')+'</span>';
   es.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})})});
 f.rp.addEventListener('input',()=>{const c=city(f.rp.value);if(c&&(!f.rb.value.trim()||f.rb.dataset.auto=='1')){f.rb.value=c;f.rb.dataset.auto='1'}});
 f.rb.addEventListener('input',e=>{if(e.isTrusted)f.rb.dataset.auto='0'});
 weekCal($('#dcal'),f.dd,sum,v=>dayFull(v,pend&&pend.id));weekCal($('#acal'),f.ad,sum,v=>pickCounts()&&dayFull(v,pend&&pend.id));
 lines();mode();
}


/* live site: the server checks the order, works out the prices itself and saves it as 'afventer betaling' */
function payLive(f,cer,lev,z,val){
 const btn=$('button.pay',f),es=$('#errsum'),say=h=>{es.hidden=false;es.innerHTML=ICO_ERR+'<span>'+h+'</span>';es.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})};
 const body={lang:LANG,type:cer?'cer':lev?'lev':'afh',date:LAST.date,slot:LAST.slot,sender:{n:val('sn'),e:val('se'),t:val('st')},
  rec:lev?{n:cer?'':val('rn'),a:val('ra'),e:cer?'':val('re'),k:cer?'':val('rk'),pc:val('rp'),by:val('rb'),typ:cer?'Kirke eller kapel':val('rt'),t:cer||f.ru.checked?'':val('rm'),unk:!cer&&f.ru.checked}:null,
  door:lev&&!cer?val('dr'):'',note:lev&&!cer?val('ri'):'',card:f.kc.checked?{t:val('kt'),name:f.ks.checked}:null,
  cer:cer?{an:val('an'),kk:val('kk'),tid:val('ctid')}:null,age:!!(f.age&&f.age.checked),
  lines:cart.map(l=>({id:l.id,qty:l.qty,opt:l.opt||'',band:l.band||null}))};
 btn.disabled=true;
 api('orders',body).then(r=>{btn.disabled=false;
  if(r.status==409&&r.data.error=='full'){SRV.full.add(body.date);const d=lev?f.dd:f.ad;d.setCustomValidity(MSGFULL);['#dcal','#acal'].forEach(s=>{const h=$(s);if(h&&h.redraw)h.redraw()});$('button.pay',f).click();return}
  if(!r.ok){say('<span>'+(r.data.msg?esc(r.data.msg):'Noget gik galt, og bestillingen er ikke sendt.')+'</span> <span>Prøv igen, eller ring til os på</span> '+TEL+'.');return}
  const o=r.data;LAST.no=o.id;LAST.items=o.items;LAST.sub=o.items.reduce((a,b)=>a+b.p,0);LAST.fee=o.fee;
  paySim(o.total,res=>{
   api('orders/'+o.id+'/sim',{res}).then(r2=>{
    if(res=='ok'&&r2.ok){try{localStorage.setItem('bh-last',JSON.stringify(LAST))}catch(_){}cart.length=0;upd();srvDays();go('#/tak');return}
    say(res=='no'?'Betalingen blev afvist, og du er ikke blevet trukket. Prøv igen, eller ring til os på '+TEL+'.':res=='ok'?'Noget gik galt med betalingen. Ring til os på '+TEL+'.':'Betalingen er ikke gennemført. Tryk på "Betal med MobilePay" for at prøve igen.')})
   .catch(()=>say('Ingen forbindelse. Tjek internettet, og prøv igen.'))});
 }).catch(()=>{btn.disabled=false;say('Ingen forbindelse. Tjek internettet, og prøv igen.')});
}
function payLiveMulti(f,body,onFull,done){
 const btn=$('button.pay',f),es=$('#errsum'),say=h=>{es.hidden=false;es.innerHTML=ICO_ERR+'<span>'+h+'</span>';es.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})};
 btn.disabled=true;
 api('orders',body).then(r=>{btn.disabled=false;
  if(r.status==409&&r.data.error=='full'){if(r.data.day)SRV.full.add(r.data.day);onFull(r.data.day);return}
  if(!r.ok){say('<span>'+(r.data.msg?esc(r.data.msg):'Noget gik galt, og bestillingen er ikke sendt.')+'</span> <span>Prøv igen, eller ring til os på</span> '+TEL+'.');return}
  const o=r.data;LAST.no=o.id;LAST.parts.forEach((x,i)=>{const s=o.orders[i];x.no=s.id;x.items=s.items;x.fee=s.fee;x.z=s.zone});
  paySim(o.total,res=>{
   api('orders/'+o.id+'/sim',{res}).then(r2=>{
    if(res=='ok'&&r2.ok){srvDays();done();return}
    say(res=='no'?'Betalingen blev afvist, og du er ikke blevet trukket. Prøv igen, eller ring til os på '+TEL+'.':res=='ok'?'Noget gik galt med betalingen. Ring til os på '+TEL+'.':'Betalingen er ikke gennemført. Tryk på "Betal med MobilePay" for at prøve igen.')})
   .catch(()=>say('Ingen forbindelse. Tjek internettet, og prøv igen.'))});
 }).catch(()=>{btn.disabled=false;say('Ingen forbindelse. Tjek internettet, og prøv igen.')});
}
/* ---------- page addresses ---------- */
/* The live site has real addresses (/buketter, /p/1/bordeaux-og-blaa), so Google can find and show every page.
   The one-file preview keeps #/buketter, because it has no server behind it. Inside the page every link is still
   written as #/key; on the live site the links are rewritten to real addresses as soon as they appear. */
const PATHS=true&&/^https?:$/.test(location.protocol);
const SITE='https://blomsterhusetkbh.dk';
const PATH_OF={baare:'baarebuketter',om:'om-os'},KEY_OF={baarebuketter:'baare','om-os':'om'};
const slug=t=>String(t).toLowerCase().replace(/æ/g,'ae').replace(/ø/g,'oe').replace(/å/g,'aa').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
/* #/key -> /address */
function pathOf(h){const k=String(h).replace(/^#\/?/,'');if(k=='sadan')return '/#sadan';
 const pm=k.match(/^p\/(\d+)$/);if(pm){const p=prod(+pm[1]);return '/p/'+pm[1]+(p?'/'+slug(p.n):'')}
 const [a,...r]=k.split('/');return '/'+[PATH_OF[a]||a,...r].join('/')}
/* the address in the browser -> key */
function keyOf(){const k=decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g,'').replace(/\.html$/,'');
 if(!k&&location.hash=='#sadan')return 'sadan';
 const pm=k.match(/^p\/(\d+)(\/.*)?$/);if(pm)return 'p/'+pm[1];
 const [a,...r]=k.split('/');return [KEY_OF[a]||a,...r].join('/')}
function fixLinks(r){if(!PATHS||!r.querySelectorAll)return;
 if(r.matches&&r.matches('a[href^="#/"]'))r.setAttribute('href',pathOf(r.getAttribute('href')));
 r.querySelectorAll('a[href^="#/"]').forEach(a=>a.setAttribute('href',pathOf(a.getAttribute('href'))))}
if(PATHS)new MutationObserver(ms=>{for(const x of ms)for(const n of x.addedNodes)if(n.nodeType==1)fixLinks(n)}).observe(document.body,{childList:true,subtree:true});

/* ---------- what Google sees for each page ---------- */
const SEO_SUF=' | Blomsterhuset, Amagerbro';
const SEO_D='Friske buketter bundet i hånden hver morgen på Holmbladsgade 11, Amagerbro. Bestil online, betal med MobilePay og få blomsterne leveret i København fra i morgen.';
/* the pages people search for get their own title and description; the rest are made from the page's own texts */
const SEO_T={
 '':['Blomsterhuset | Blomsterbutik på Amagerbro med levering i København',SEO_D],
 buketter:['Buketter med levering i København'+SEO_SUF,'Friske buketter bundet i hånden på Amagerbro til fødselsdag, tak og kærlighed. Bestil online og få dem leveret i København fra i morgen.'],
 baare:['Bårebuketter med levering til kirken'+SEO_SUF,'Bårebuketter, hjerter og gravdekorationer bundet med omtanke. Vi leverer til kirke eller kapel i København i god tid før bisættelsen.'],
 bryllup:['Brudebuketter og bryllupsblomster'+SEO_SUF,'Brudebuketter og buketter til brudepigerne, bundet i hånden på Amagerbro. Book en uforpligtende snak om farver, blomster og pris til jeres bryllup.'],
 foedselsdag:['Fødselsdagsbuketter med levering'+SEO_SUF,'Buketter til fødselsdagen, med eller uden flag. Bestil i dag, så leverer vi i København i morgen. Bundet i hånden på Holmbladsgade, Amagerbro.'],
 populaere:['Mest populære buketter'+SEO_SUF,'De buketter, flest vælger hos Blomsterhuset. Bundet i hånden på Holmbladsgade og leveret i København fra i morgen.'],
 om:['Om Blomsterhuset | Blomsterbutik på Holmbladsgade, Amagerbro','Blomsterhuset har ligget på Holmbladsgade på Amagerbro i over 28 år. Buketterne bliver bundet i hånden hver morgen, og vi leverer i hele København.'],
 erhverv:['Blomster til virksomheder i København'+SEO_SUF,'Blomster til kontoret, butikken, receptionen og jeres arrangementer. Gaver til medarbejdere og kunder. Virksomheder kan betale med faktura.'],
 gaver:['Gaver og kort til buketten'+SEO_SUF,'Et håndskrevet kort eller en god flaske vin sammen med buketten. Vælg det i kurven, så leverer vi det hele sammen.'],
 faq:['Ofte stillede spørgsmål om levering og bestilling | Blomsterhuset','Svar på det, de fleste spørger om: levering, tidsrum, priser, betaling med MobilePay, afhentning i butikken og bårebuketter til bisættelsen.'],
 handelsbetingelser:['Handelsbetingelser | Blomsterhuset','Handelsbetingelser for køb hos Blomsterhuset, Holmbladsgade 11, 2300 København S: bestilling, priser, levering, betaling og reklamation.'],
 privatliv:['Privatlivspolitik | Blomsterhuset','Hvilke oplysninger Blomsterhuset gemmer, hvorfor, og hvor længe. Vi bruger kun dine oplysninger til at binde, levere og betale for din buket.']
};
/* pages Google should not show: the checkout, the thank-you page, forms and the admin */
const PRIVATE=h=>['kasse','tak','bryllup-snak','sadan'].includes(h)||h=='admin'||h.startsWith('admin/');
const cut=(t,n=158)=>t.length<=n?t:t.slice(0,t.lastIndexOf(' ',n-1)).replace(/[,.;:]$/,'')+'…';
const crumbs=list=>({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Forside','#/'],...list].map(([n,h],i)=>({'@type':'ListItem',position:i+1,name:n,item:SITE+pathOf(h)}))});
const prodLd=(p,path)=>Object.assign({'@context':'https://schema.org','@type':'Product',name:p.n,description:p.d||p.s,brand:{'@type':'Brand',name:'Blomsterhuset'},
 offers:{'@type':'Offer',url:SITE+path,priceCurrency:'DKK',price:String(p.p),availability:'https://schema.org/InStock',seller:{'@id':SITE+'/#butik'}}},PATHS?{image:p.im.map(k=>SITE+IMG[k])}:{});
/* is this a page Google should list? A list page with no bouquets in it is not */
function seoInfo(h){
 const pm=h.match(/^p\/(\d+)$/),p=pm&&prod(+pm[1]);
 if(p){const path=pathOf('#/'+h),c=COL[p.c];
  return {t:`${p.n}, ${p.p} kr.${SEO_SUF}`,d:cut(`${p.s} ${p.p} kr. Bundet i hånden på Amagerbro og leveret i København fra i morgen, eller hent den i butikken.`),
   path,idx:true,img:PATHS?SITE+IMG[p.im[0]]:'',ld:[prodLd(p,path),crumbs(c?[[c.n,'#/'+p.c],[p.n,'#/'+h]]:[[p.n,'#/'+h]])]}}
 if(PRIVATE(h))return {path:pathOf('#/'+h),idx:false};
 const col=COL[h],name=col?(col.h1||col.n):'',known=h==''||SEO_T[h]||col;
 if(!known)return {path:'/',idx:false};
 const par=col&&col.g!=h&&COL[col.g]?[[COL[col.g].n,'#/'+col.g]]:[];
 const idx=!col||!!col.over||inCol(h).length>0;
 const [t,d]=SEO_T[h]||[name+SEO_SUF,cut(col.d+' Bundet i hånden på Amagerbro og leveret i København fra i morgen.')];
 const pageName=col?col.n:{om:'Om os',erhverv:'Erhverv',gaver:'Gaver og kort',faq:'Ofte stillede spørgsmål',handelsbetingelser:'Handelsbetingelser',privatliv:'Privatlivspolitik'}[h];
 return {t,d,path:h?pathOf('#/'+h):'/',idx,ld:h?[crumbs([...par,[pageName||name,'#/'+h]])]:[]};
}
function seoApply(h){
 const s=seoInfo(h),url=SITE+s.path.replace('/#sadan','/'),set=(q,a,v)=>{const e=document.head.querySelector(q);if(e)e.setAttribute(a,v)};
 if(s.t&&LANG=='da'){SEO_T0=document.title;SEO_T1=s.t;document.title=s.t}
 const t=s.t||document.title,d=s.d||SEO_D;
 set('meta[name=description]','content',d);set('link[rel=canonical]','href',url);
 set('meta[property="og:url"]','content',url);set('meta[property="og:title"]','content',h==''?'Blomsterhuset · Buketter fra Holmbladsgade':t.replace(/ \| .*$/,'')+' · Blomsterhuset');
 set('meta[property="og:description"]','content',d);
 if(PATHS)set('meta[property="og:image"]','content',s.img||SITE+'/og.jpg');
 set('meta[name=robots]','content',false&&s.idx?'index, follow':'noindex, nofollow');
 let ld=$('#ldp');
 if(s.ld&&s.ld.length){if(!ld){ld=document.createElement('script');ld.type='application/ld+json';ld.id='ldp';document.head.appendChild(ld)}ld.textContent=JSON.stringify(s.ld.length==1?s.ld[0]:s.ld)}
 else if(ld)ld.remove();
}
/* for the build: every page that goes in the sitemap, and the app pages that need a file of their own */
const seoPages=()=>['',...Object.keys(COL),...P.map(p=>'p/'+p.id),'om','erhverv','gaver','faq','handelsbetingelser','privatliv'].filter(h=>seoInfo(h).idx).map(h=>pathOf('#/'+h));
const appPages=()=>['kasse','tak','bryllup-snak','admin','admin/ordrer','admin/levering','admin/bryllup','admin/fakturaer'].map(h=>pathOf('#/'+h));

/* ---------- router ---------- */
/* in-page navigation. Links are handled here (not by the browser) so they also work inside sandboxed previews;
   if a viewer refuses to change the url hash, the page still navigates from its own state */
let soft=null;
const curHash=()=>PATHS?'#/'+keyOf():soft!==null?soft:location.hash;
function go(h){
 if(PATHS){const p=h[0]=='/'?h:pathOf(h);if(location.pathname+location.hash!==p)history.pushState(null,'',p);route();return}
 if(soft===null&&location.hash===h){route();return}
 soft=null;
 try{location.hash=h}catch(_){}
 if(location.hash!==h){soft=h;route()}
}
/* the map is only fetched from Google when someone asks for it */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-map]');if(!b)return;const box=b.closest('.fmap,.map');box.insertAdjacentHTML('beforeend',MAPIFRAME);b.closest('.pin').remove()});
document.addEventListener('click',e=>{
 const d=e.target.closest&&e.target.closest('a[data-dlg]');
 if(d&&!e.defaultPrevented){e.preventDefault();openLegal(d.dataset.dlg);return}
 const a=e.target.closest&&e.target.closest('a[href^="#/"],a[href^="/"]');
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
 const h=a.getAttribute('href');
 // files (photos, the share picture) and the server's own addresses are left to the browser
 if(h[0]=='/'&&(!PATHS||/^\/(api|img|fonts)\//.test(h)||/\.[a-z0-9]{2,4}$/i.test(h.split(/[?#]/)[0])))return;
 e.preventDefault();go(h);
});
function route(){document.body.classList.remove('pinv-on');
 const h=curHash().replace(/^#\/?/,''),m=$('#m');
 scrollTo({top:0,behavior:'instant'});
 $('#bb').classList.remove('on');document.body.classList.remove('has-bb');
 let tab='';
 ['#dl','#adl','#odl','#drw','#lgl'].forEach(s=>{const d=$(s);if(d&&d.open)d.close()});
 const adm=h=='admin'||h.startsWith('admin/');document.body.classList.toggle('adm',adm);
 if(adm){if(SERVER&&SRV.adm&&Date.now()-SRV.at>15000){srvAdmin().then(()=>admRe()).catch(()=>{})}adminPage(m,h);document.title='Admin | Blomsterhuset';$$('#tabs .t1[data-k]').forEach(a=>a.classList.remove('on'));seoApply(h);return}
 if(h=='kasse')kasse(m);
 else if(h=='faq')faqPage(m);
 else if(h=='handelsbetingelser')legalPage(m,'handel');
 else if(h=='privatliv')legalPage(m,'privat');
 else if(h=='om')omPage(m);
 else if(h=='gaver'){gaverPage(m);tab='gaver'}
 else if(h=='erhverv')erhvervPage(m);
 else if(h=='tak')takPage(m);
 else if(h=='bryllup-snak'){bryllupPage(m);tab='bryllup'}
 else if(h.startsWith('p/')){const id=parseInt(h.slice(2),10),p=prod(id);pdp(m,id);tab=p?p.c:''}
 else if(COL[h]){collection(m,h);tab=COL[h].g}
 else{home(m);if(h=='sadan'){requestAnimationFrame(()=>$('#sadan').scrollIntoView({behavior:'smooth'}))}}
 const TT={kasse:'Kurv og kasse',faq:'Ofte stillede spørgsmål'},pp=h.startsWith('p/')&&prod(parseInt(h.slice(2),10));
 if(TT[h])document.title=TT[h]+' | Blomsterhuset';
 else if(pp)document.title=pp.n+' | Blomsterhuset';
 else if(!(COL[h]||h=='om'||h=='erhverv'||h=='gaver'||h=='tak'||h=='bryllup-snak'||h=='handelsbetingelser'||h=='privatliv'))document.title='Blomsterhuset | Buketter fra Holmbladsgade, Amagerbro';
 $$('#tabs .ni.open').forEach(x=>x.classList.remove('open'));
 $$('#tabs .t1[data-k]').forEach(a=>{const on=a.dataset.k===tab;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 m.classList.remove('page');void m.offsetWidth;m.classList.add('page');
 seoApply(h);
 reveal();
}
addEventListener('scroll',()=>$('#top').classList.toggle('solid',scrollY>10),{passive:true});
addEventListener('hashchange',()=>{
 // live site: an old #/ link becomes a real address; other # jumps stay inside the page
 if(PATHS){if(location.hash.startsWith('#/')){history.replaceState(null,'',pathOf(location.hash));route()}return}
 soft=null;route()});
addEventListener('popstate',()=>{if(PATHS)route()});

/* bigger text on request (for everyone who finds small text hard to read) */
/* text size steps (no button any more; browsers zoom fine; kept for the layout tests) */
const TS=[100,112.5,125];
function setTS(i){document.documentElement.style.fontSize=TS[i]+'%'}
try{localStorage.removeItem('bh-ts')}catch(_){}

$('#fh').innerHTML=SHOP.hours.map(([d,h])=>`<div><dt>${d}</dt><dd>${h}</dd></div>`).join('');
$('.fedge').innerHTML=treeline(77,34,50,125,'#0f2a21',.9,false,160)+treeline(41,40,40,108,'#07110d',1,false,160);
/* the cart survives closing the page */
try{const c=JSON.parse(localStorage.getItem('bh-cart')||'[]');if(Array.isArray(c))c.forEach(l=>{if(l&&(prod(l.id)||addon(l.id))&&l.qty>0&&!(prod(l.id)&&l.size))cart.push(Object.assign({id:l.id,opt:l.opt,qty:Math.min(99,l.qty|0)},l.band&&typeof l.band.t=='string'?{band:{t:String(l.band.t).slice(0,80),f:String(l.band.f||'').slice(0,80-String(l.band.t).slice(0,80).length)}}:{}))})}catch(_){}
if(PATHS&&location.hash.startsWith('#/'))history.replaceState(null,'',pathOf(location.hash));
buildNav();navEvents();
upd();
route();
fixLinks(document);
themeUi();
if(LANG=='en')setLang('en');

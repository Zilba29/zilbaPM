// Valeurs pour 100 g (cru / sec sauf mention). Prix €/kg (ou €/L), estimations discount (type Lidl/Aldi) fin 2026.
const FOODS = {
  avoine:{n:"Flocons d'avoine",k:372,p:13.5,c:58.7,f:7,ray:"Épicerie",pk:1000,pr:1.6},
  lait:{n:"Lait demi-écrémé",k:46,p:3.3,c:4.8,f:1.6,ray:"Frais & laitier",pk:1000,pr:0.95,u:"ml"},
  whey:{n:"Whey (concentrée)",k:380,p:75,c:7,f:6,ray:"Compléments",pk:1000,pr:24},
  banane:{n:"Bananes",k:90,p:1.1,c:20.5,f:0.3,ray:"Fruits & légumes",pk:1000,pr:1.7},
  pomme:{n:"Pommes",k:54,p:0.3,c:12,f:0.2,ray:"Fruits & légumes",pk:1000,pr:2.2},
  rouges:{n:"Fruits rouges surgelés",k:45,p:1,c:9,f:0.3,ray:"Surgelés",pk:750,pr:4.6},
  cacahuete:{n:"Beurre de cacahuète",k:600,p:25,c:14,f:50,ray:"Épicerie",pk:350,pr:6.5},
  riz:{n:"Riz blanc",k:355,p:7,c:78,f:0.9,ray:"Épicerie",pk:1000,pr:1.9},
  pates:{n:"Pâtes",k:355,p:12.5,c:71,f:1.5,ray:"Épicerie",pk:1000,pr:1.4},
  pdt:{n:"Pommes de terre",k:77,p:2,c:17,f:0.1,ray:"Fruits & légumes",pk:2500,pr:1.3},
  pain:{n:"Pain de mie complet",k:250,p:9,c:44,f:3.5,ray:"Boulangerie",pk:500,pr:3.2},
  wrap:{n:"Tortillas de blé",k:300,p:8.5,c:50,f:7,ray:"Boulangerie",pk:370,pr:4.3},
  poulet:{n:"Filets de poulet",k:110,p:23.5,c:0,f:1.5,ray:"Viande & poisson",pk:1000,pr:8.5},
  boeuf:{n:"Bœuf haché 5 % (surgelé)",k:125,p:21,c:0,f:5,ray:"Viande & poisson",pk:1000,pr:9},
  jambon:{n:"Jambon blanc",k:115,p:21,c:1,f:3,ray:"Viande & poisson",pk:200,pr:11},
  thon:{n:"Thon au naturel (égoutté)",k:110,p:25,c:0,f:1,ray:"Épicerie",pk:420,pr:12},
  lentilles:{n:"Lentilles (conserve égouttée)",k:105,p:8,c:15,f:0.5,ray:"Épicerie",pk:530,pr:2.2},
  huile:{n:"Huile d'olive",k:900,p:0,c:0,f:100,ray:"Épicerie",pk:1000,pr:9,u:"ml"},
  emmental:{n:"Emmental râpé",k:380,p:28,c:0,f:30,ray:"Frais & laitier",pk:200,pr:9},
  poelee:{n:"Poêlée de légumes (sans brocoli/chou-fleur)",k:45,p:1.8,c:6,f:1.2,ray:"Surgelés",pk:1000,pr:2.6},
  haricots:{n:"Haricots verts surgelés",k:30,p:2,c:4.5,f:0.2,ray:"Surgelés",pk:1000,pr:2.2},
  tomate:{n:"Tomates concassées",k:25,p:1.2,c:4,f:0.2,ray:"Épicerie",pk:400,pr:2.2},
  courgette:{n:"Courgettes",k:17,p:1.2,c:2.5,f:0.3,ray:"Fruits & légumes",pk:1000,pr:2.4},
  carotte:{n:"Carottes",k:40,p:0.8,c:8,f:0.2,ray:"Fruits & légumes",pk:1000,pr:1.2},
  miel:{n:"Miel",k:320,p:0.4,c:80,f:0,ray:"Épicerie",pk:500,pr:9},
  amandes:{n:"Amandes",k:600,p:22,c:8,f:52,ray:"Épicerie",pk:200,pr:13},
  bonbons:{n:"Bonbons gélifiés",k:340,p:6,c:77,f:0.2,ray:"Plaisir",pk:300,pr:5},
  gateau:{n:"Gâteau / cookies (plaisir)",k:470,p:6,c:60,f:22,ray:"Plaisir",pk:300,pr:7},
  jus:{n:"Jus d'orange",k:44,p:0.7,c:10,f:0.1,ray:"Épicerie",pk:1000,pr:1.3,u:"ml"},
  barre:{n:"Barres protéinées (60 g, sans lait en boisson)",k:360,p:33,c:38,f:12,ray:"Protéines & sport",pk:240,pr:18},
  hipro:{n:"Boisson yaourt HiPRO (300 g)",k:47,p:8.3,c:3,f:0.2,ray:"Frais & laitier",pk:300,pr:6.5},
  sardines:{n:"Sardines à l'huile (égouttées)",k:210,p:24,c:0,f:13,ray:"Épicerie",pk:95,pr:10.5},
  dinde:{n:"Blanc de dinde en tranches",k:110,p:21,c:1,f:2,ray:"Viande & poisson",pk:200,pr:13},
  choco:{n:"Chocolat noir 70 %",k:570,p:8,c:34,f:42,ray:"Plaisir",pk:200,pr:11}
};
const M = (t,h,n,items,note)=>({t,h,n,items,note});
// Sans lait ni shake : porridge à l'eau, protéines par la viande, le poisson, le jambon, l'emmental.
const pdj=(v)=>M("Petit-déjeuner","7h30",v?"Porridge fruits rouges-cacahuète (à l'eau)":"Porridge banane-cacahuète (à l'eau)",[["avoine",90],v?["rouges",100]:["banane",120],["cacahuete",25],["miel",15],["jus",250]],"Flocons cuits 3 min dans 250 ml d'eau + pincée de sel. Le jus d'orange = 110 kcal faciles à boire.");
const muscu = (v)=>[
  pdj(),
  M("Collation","10h30","Sandwich jambon-emmental + pomme",[["pain",75],["jambon",40],["emmental",15],["pomme",150]]),
  M("Déjeuner","12h30",v.dej.n,v.dej.i),
  M("Pré-entraînement","16h30","Tartines miel + banane",[["pain",75],["miel",15],["banane",120]],"60–90 min avant : glucides digestes, peu de gras et de fibres."),
  M("Pendant / juste après","18h-19h15","Eau + bonbons, puis HiPRO en sortant",[["bonbons",30],["hipro",300]],"Pendant : 500–750 ml d'eau et 30 g de bonbons (~23 g de glucides rapides). En sortant de la salle : 1 bouteille HiPRO = 25 g de protéines."),
  M("Dîner post-séance","19h45",v.din.n,v.din.i,"Ton repas de récup : dans l'heure après la séance, ~40 g de protéines + glucides. Pas besoin de shake."),
  M("Soirée","22h15","Barre protéinée chocolat (ta part plaisir)",[["barre",60]],"Le goût d'une barre chocolatée + 20 g de protéines avant de dormir. 1 par jour max.")
];
const padel = (v)=>[
  pdj(),
  M("Collation","10h30","Tartines cacahuète + pomme",[["pain",75],["cacahuete",20],["pomme",150]]),
  M("Déjeuner","12h30",v.dej.n,v.dej.i),
  M("Pré-entraînement","17h","Tartines miel + banane",[["pain",75],["miel",20],["banane",120]],"1h-1h30 avant le padel : glucides faciles."),
  M("Pendant / juste après","18h-19h30","Eau + bonbons, puis HiPRO après le match",[["bonbons",40],["hipro",300]],"500–800 ml/h, bonbons entre les sets si le match dure > 75 min. Après le match : 1 bouteille HiPRO = 25 g de protéines."),
  M("Dîner post-match","20h",v.din.n,v.din.i,"Repas de récup dans l'heure : protéines + glucides."),
  M("Soirée","22h15","Fruits + amandes",[["pomme",150],["amandes",15]])
];
const repos = (v)=>[
  pdj(1),
  M("Collation","11h","Sandwich jambon-emmental + pomme",[["pain",75],["jambon",60],["emmental",15],["pomme",150]]),
  M("Déjeuner","13h",v.dej.n,v.dej.i),
  M("Goûter","16h30","Fruits + amandes",[["banane",120],["amandes",20]]),
  M("Dîner","20h",v.din.n,v.din.i),
  M("Soirée","22h30","Plaisir",[v.soir])
];
const DAYS = [
 {d:"Lundi",type:"Musculation",meals:muscu({
   dej:{n:"Riz, poulet, poêlée de légumes",i:[["riz",90],["poulet",130],["poelee",200],["huile",10]]},
   din:{n:"Pâtes bolognaise courgettes",i:[["pates",110],["boeuf",130],["tomate",200],["courgette",150],["emmental",10],["huile",5]]},
   soir:["choco",20]})},
 {d:"Mardi",type:"Padel",meals:padel({
   dej:{n:"Pâtes au thon, sauce tomate",i:[["pates",110],["thon",120],["tomate",200],["emmental",10],["huile",10]]},
   din:{n:"Poulet, pommes de terre rôties, haricots verts",i:[["poulet",140],["pdt",350],["haricots",200],["huile",10]]}})},
 {d:"Mercredi",type:"Repos",meals:repos({
   dej:{n:"Chili de bœuf aux lentilles et riz",i:[["riz",90],["boeuf",120],["lentilles",130],["tomate",200],["huile",5]]},
   din:{n:"Wraps poulet-carottes râpées",i:[["wrap",124],["poulet",130],["carotte",120],["emmental",15],["huile",5]]},
   soir:["gateau",40]})},
 {d:"Jeudi",type:"Musculation",meals:muscu({
   dej:{n:"Riz cantonais maison (poulet)",i:[["riz",90],["poulet",130],["poelee",200],["huile",10]]},
   din:{n:"Pâtes au thon, sauce tomate",i:[["pates",110],["thon",120],["tomate",200],["emmental",10],["huile",10]]},
   soir:["bonbons",30]})},
 {d:"Vendredi",type:"Repos",meals:repos({
   dej:{n:"Poulet, pommes de terre, haricots verts",i:[["poulet",130],["pdt",350],["haricots",200],["huile",10]]},
   din:{n:"Pâtes bolognaise",i:[["pates",110],["boeuf",120],["tomate",200],["courgette",150],["emmental",10],["huile",5]]},
   soir:["choco",25]})},
 {d:"Samedi",type:"Musculation",meals:muscu({
   dej:{n:"Burger maison (pain de mie) + potatoes au four",i:[["pain",75],["boeuf",120],["emmental",15],["pdt",200],["huile",5]]},
   din:{n:"Riz, chili bœuf-lentilles",i:[["riz",80],["boeuf",100],["lentilles",130],["tomate",200],["huile",5]]},
   soir:["gateau",40]})},
 {d:"Dimanche",type:"Padel",meals:padel({
   dej:{n:"Wraps poulet-carottes",i:[["wrap",124],["poulet",130],["carotte",120],["emmental",10],["huile",5]]},
   din:{n:"Riz cantonais poulet-légumes",i:[["riz",100],["poulet",130],["poelee",200],["huile",10]]}})}
];
if(typeof module!=="undefined")module.exports={FOODS,DAYS};

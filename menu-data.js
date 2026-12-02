// Auto-generated restaurant configuration & menu catalog
window.SITE_CONFIG = {
  "slug": "kungstensgatan12",
  "brandName": "Kungstensgatan 12",
  "brandShort": "Kungstensgatan 12",
  "city": "Stockholm",
  "address": "Kungstensgatan 12",
  "zipCity": "113 57 Stockholm",
  "phone": "076-014 85 35",
  "swish": "123 456 78 90",
  "instagram": "",
  "defaultImg": "../assets/images/hero.jpg",
  "cookingVerb": "Förbereds",
  "weekData": [
    {
      "day": "Mån",
      "rev": 9800,
      "ord": 64
    },
    {
      "day": "Tis",
      "rev": 11400,
      "ord": 75
    },
    {
      "day": "Ons",
      "rev": 12200,
      "ord": 81
    },
    {
      "day": "Tor",
      "rev": 11900,
      "ord": 78
    },
    {
      "day": "Fre",
      "rev": 13600,
      "ord": 89
    }
  ],
  "baseBestSellers": [
    {
      "name": "Pasta K12 (Mezzi Rigatoni & Oxfilé)",
      "cat": "Italiensk Pasta",
      "img": "assets/images/k12-pasta.jpg",
      "sold": 112,
      "rev": 15120
    },
    {
      "name": "Stekt fläsk med raggmunkar & lingon",
      "cat": "Dagens Husman",
      "img": "assets/images/k12-husman.jpg",
      "sold": 94,
      "rev": 12690
    },
    {
      "name": "Oxfilémedaljonger i rödvinssås",
      "cat": "Dagens Husman",
      "img": "assets/images/k12-husman.jpg",
      "sold": 68,
      "rev": 10812
    },
    {
      "name": "Räksallad med avocado & ägg",
      "cat": "Vardagssallader",
      "img": "assets/images/sallad.jpg",
      "sold": 51,
      "rev": 6987
    },
    {
      "name": "VEG: Västerbottenpaj med Caprese",
      "cat": "Italiensk Pasta & Paj",
      "img": "assets/images/k12-paj.jpg",
      "sold": 46,
      "rev": 5750
    }
  ],
  "heatmap": [
    {
      "hour": "08:00–10:30",
      "label": "Morgonfika & smörgås",
      "orders": 24,
      "pct": 38
    },
    {
      "hour": "11:00–12:00",
      "label": "Tidig lunch",
      "orders": 48,
      "pct": 75
    },
    {
      "hour": "12:00–13:15",
      "label": "Lunchrush",
      "orders": 64,
      "pct": 100
    },
    {
      "hour": "13:15–14:30",
      "label": "Sen lunch",
      "orders": 22,
      "pct": 34
    }
  ],
  "defaultSettings": {
    "name": "Kungstensgatan 12",
    "address": "Kungstensgatan 12",
    "zipCity": "113 57 Stockholm",
    "phone": "076-014 85 35",
    "swish": "123 456 78 90",
    "instagram": "",
    "waitTime": "10–15 min",
    "orderType": "Förbeställ lunch · Vasastan",
    "acceptOrders": true,
    "staffPin": "1234",
    "introMsg": "Tack för din beställning hos Kungstensgatan 12! Vi bekräftar din beställning inom kort.",
    "outroMsg": "Välkommen till Kungstensgatan 12, Stockholm. Swish: 123 456 78 90"
  },
  "defaultOrders": [
    {
      "id": "#1024",
      "customer": "Johan Lindqvist",
      "phone": "070-611 45 20",
      "tid": "11:35",
      "pickupTime": "12:00",
      "kanal": "Swish",
      "paymentStatus": "verified",
      "total": 270,
      "status": "cooking",
      "elapsedSec": 210,
      "note": "Kontor på Sveavägen",
      "items": [
        {
          "qty": 1,
          "name": "Pasta K12 (Mezzi Rigatoni & Oxfilé)",
          "price": 135,
          "mods": []
        },
        {
          "qty": 1,
          "name": "Stekt fläsk med raggmunkar & lingon",
          "price": 135,
          "mods": []
        }
      ]
    },
    {
      "id": "#1023",
      "customer": "Karin Nyström",
      "phone": "073-402 91 18",
      "tid": "11:28",
      "pickupTime": "Snarast",
      "kanal": "Swish",
      "paymentStatus": "unverified",
      "total": 162,
      "status": "new",
      "elapsedSec": 65,
      "note": "",
      "items": [
        {
          "qty": 1,
          "name": "Räksallad med avocado & ägg",
          "price": 137,
          "mods": [
            "Vitlöksdressing"
          ]
        },
        {
          "qty": 1,
          "name": "Läsk / Ramlösa 33 cl",
          "price": 25,
          "mods": []
        }
      ]
    }
  ],
  "defaultHours": [
    {
      "day": "Måndag–Fredag (Café)",
      "time": "08:00–15:00",
      "note": "Ofta på plats innan 08:00"
    },
    {
      "day": "Måndag–Fredag (Lunch)",
      "time": "11:00–14:00",
      "note": "Fre sista order 13:30"
    },
    {
      "day": "Lördag–Söndag",
      "time": "Stängt",
      "note": "Catering efter bokning"
    }
  ],
  "defaultCatering": [
    {
      "title": "Arkitektkontor Vasastan — Lunchbuffé",
      "meta": "12 dec · 25 personer · Rådmansgatan",
      "phone": "070-554 12 88",
      "status": "new"
    }
  ]
};

const MENU = [
  {
    "id": "husman",
    "label": "Dagens Husman",
    "desc": "Svensk husmanskost lagad från grunden – avhämtning vardagar 11:00–14:00.",
    "optGroup": "lunch",
    "items": [
      {
        "id": "stekt-flask-med-raggmunkar-lingon",
        "name": "Stekt fläsk med raggmunkar & lingon",
        "price": 135,
        "desc": "Klassisk svensk husmanskost med krispiga raggmunkar och rårörda lingon.",
        "img": "assets/images/k12-husman.jpg"
      },
      {
        "id": "oxfilemedaljonger-i-rodvinssas",
        "name": "Oxfilémedaljonger i rödvinssås",
        "price": 159,
        "desc": "Vinhandlarens rödvinssås, nyslagen bearnaise, grönsaker och ugnsstekta rotfrukter.",
        "img": "assets/images/k12-husman.jpg"
      },
      {
        "id": "225-g-oxfiletournedos",
        "name": "225 g Oxfilétournedos",
        "price": 169,
        "desc": "Fredagsklassiker med rödvinssås, nyslagen bearnaise, grönsaker & potatisgratäng.",
        "img": "assets/images/k12-husman.jpg"
      },
      {
        "id": "panerad-spattafile-med-skagenrora",
        "name": "Panerad Spättafilé med Skagenröra",
        "price": 135,
        "desc": "Handskalade räkor, majjo & pepparrot, gröna ärtor & potatispuré.",
        "img": "assets/images/fish-chips.jpg"
      },
      {
        "id": "kaldolmar-med-graddsas-lingon",
        "name": "Kåldolmar med gräddsås & lingon",
        "price": 135,
        "desc": "Klassisk husmanskost serverad med gräddsås, lingon och potatispuré.",
        "img": "assets/images/k12-husman.jpg"
      },
      {
        "id": "aggpanerad-torskfile",
        "name": "Äggpanerad torskfilé",
        "price": 135,
        "desc": "Dansk remouladsås, gröna ärtor & kokt delikatesspotatis.",
        "img": "assets/images/fish-chips.jpg"
      },
      {
        "id": "artsoppa-pannkakor",
        "name": "Ärtsoppa & pannkakor",
        "price": 120,
        "desc": "Med eller utan fläsk, pannkakor med jordgubbssylt & vispad grädde.",
        "img": "assets/images/k12-paj.jpg"
      }
    ]
  },
  {
    "id": "pasta",
    "label": "Italiensk Pasta & Paj",
    "desc": "Klassiska Vasastanfavoriter med färskriven Grana Padano.",
    "optGroup": "lunch",
    "items": [
      {
        "id": "pasta-k12-mezzi-rigatoni-oxfile",
        "name": "Pasta K12 (Mezzi Rigatoni & Oxfilé)",
        "price": 135,
        "desc": "Oxfilé, färsk svamp, Dijonsenap, rött vin, grädde & färskriven Grana Padano.",
        "img": "assets/images/k12-pasta.jpg"
      },
      {
        "id": "pastasedani-med-italiensk-salsiccia",
        "name": "Pastasedani med italiensk salsiccia",
        "price": 129,
        "desc": "Italiensk salsiccia, tomat, grädde & färskriven Grana Padano.",
        "img": "assets/images/k12-pasta.jpg"
      },
      {
        "id": "pollo-alla-cacciatora",
        "name": "Pollo alla cacciatora",
        "price": 135,
        "desc": "Kycklinglårfilé på norditalienskt vis med selleri, oliver, salvia, kapris, rött vin & potatispuré.",
        "img": "assets/images/k12-pasta.jpg"
      },
      {
        "id": "fiskrisotto-med-scampi-torsk-lax",
        "name": "Fiskrisotto med scampi, torsk & lax",
        "price": 135,
        "desc": "Spenat, spetskål, citron, vitt vin, grädde & färskriven Grana Padano.",
        "img": "assets/images/k12-pasta.jpg"
      },
      {
        "id": "veg-lasagne-ai-funghi-porcini",
        "name": "VEG: Lasagne ai funghi porcini",
        "price": 125,
        "desc": "Karl-Johansvamp, champinjoner, spenat, tomat, mozzarella & grädde.",
        "img": "assets/images/k12-pasta.jpg"
      },
      {
        "id": "veg-vasterbottenpaj-med-caprese",
        "name": "VEG: Västerbottenpaj med Caprese",
        "price": 125,
        "desc": "Mozzarella, plommontomater, färsk basilika & caesardressing.",
        "img": "assets/images/k12-paj.jpg"
      },
      {
        "id": "pizza-italiana-med-coppa-salami",
        "name": "Pizza Italiana med Coppa & Salami",
        "price": 125,
        "desc": "Mozzarella, tomat, coppa, italiensk salami & rucola.",
        "img": "assets/images/pizza-it.jpg"
      }
    ]
  },
  {
    "id": "sallader",
    "label": "Vardagssallader",
    "desc": "Serveras varje vardag mellan 11:00 och 14:00.",
    "optGroup": "sallad",
    "items": [
      {
        "id": "varm-kycklingsallad-med-ch-vre",
        "name": "Varm kycklingsallad med chèvre",
        "price": 129,
        "desc": "Serveras alla vardagar inkl. bröd och smör.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "varm-ch-vresallad-med-honung",
        "name": "Varm chèvresallad med honung",
        "price": 129,
        "desc": "Klassisk varm getostsallad ringlad med honung.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "coppa-mozzarellasallad",
        "name": "Coppa & mozzarellasallad",
        "price": 129,
        "desc": "Italiensk chark, färsk mozzarella och plommontomater.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "raksallad-med-avocado-agg",
        "name": "Räksallad med avocado & ägg",
        "price": 137,
        "desc": "Handskalade räkor, färsk avokado och kokt ägg.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "tonfisksallad-med-agg",
        "name": "Tonfisksallad med ägg",
        "price": 129,
        "desc": "Klassisk bistrosallad med tonfisk och ägg.",
        "img": "assets/images/sallad.jpg"
      }
    ]
  },
  {
    "id": "butik",
    "label": "Italiensk Deli & Fika",
    "desc": "Ostar från charken & morgonfika från kl 08:00.",
    "optGroup": "deli",
    "items": [
      {
        "id": "parmigiano-reggiano-30-man-per-kg",
        "name": "Parmigiano Reggiano 30 mån+ (per kg)",
        "price": 319,
        "desc": "Lagrad parmesanost från vår italienska deli sedan 1984.",
        "img": "assets/images/k12-ost.jpg"
      },
      {
        "id": "grana-padano-12-man-per-kg",
        "name": "Grana Padano 12 mån+ (per kg)",
        "price": 219,
        "desc": "Utmärkt till pasta och risotto – hel bit från charken.",
        "img": "assets/images/k12-ost.jpg"
      },
      {
        "id": "gorgonzola-getost-per-kg",
        "name": "Gorgonzola / Getost (per kg)",
        "price": 179,
        "desc": "Krämig italiensk blåmögelost eller klassisk getost.",
        "img": "assets/images/k12-ost.jpg"
      },
      {
        "id": "kaffe-hembakad-bulle",
        "name": "Kaffe & Hembakad Bulle",
        "price": 55,
        "desc": "Morgonkaffe med färsk bulle (öppet från 08:00).",
        "img": "assets/images/k12-paj.jpg"
      },
      {
        "id": "lask-ramlosa-33-cl",
        "name": "Läsk / Ramlösa 33 cl",
        "price": 25,
        "desc": "Kall dryck till avhämtningen.",
        "img": "assets/images/drinks-assorted.jpg"
      }
    ]
  }
];

const MODIFIER_GROUPS = {
  "lunch": [
    {
      "label": "Upplägg för avhämtning",
      "type": "radio",
      "choices": [
        {
          "label": "Avhämtning med sallad & bröd (ingår)",
          "price": 0,
          "includedLabel": "Ingår"
        }
      ]
    },
    {
      "label": "Tillval",
      "type": "checkbox",
      "choices": [
        {
          "label": "Läsk / Ramlösa 33 cl",
          "price": 25
        },
        {
          "label": "Vitlöksbröd",
          "price": 25
        },
        {
          "label": "Extra Grana Padano",
          "price": 15
        }
      ]
    }
  ],
  "sallad": [
    {
      "label": "Välj dressing (ingår)",
      "type": "radio",
      "choices": [
        {
          "label": "Vitlöksdressing",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Kebabsås mild",
          "price": 0
        },
        {
          "label": "Rhode Island",
          "price": 0
        },
        {
          "label": "Olivolja & vinäger",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Nybakat bröd (extra)",
          "price": 15
        },
        {
          "label": "Fetaost",
          "price": 15
        }
      ]
    }
  ],
  "deli": [
    {
      "label": "Förpackning",
      "type": "radio",
      "choices": [
        {
          "label": "Skuren bit vid disken",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Färdigriven i burk",
          "price": 0
        }
      ]
    }
  ]
};

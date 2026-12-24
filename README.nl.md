# Lab voor AI-soevereiniteit

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

**Wie kan ingrijpen als een AI-systeem urgente verwijzingen mist?** Twee ziekenhuisnetwerken krijgen evenveel kansen om te leren. Varieer hoe ze bewijs bewaren, methoden delen, bezwaren behandelen en besluiten aanpassen.

[Start de simulatie](https://kimphuctran.github.io/ai-sovereignty-lab/?lang=nl) · [Lees het artikel](https://arxiv.org/abs/2606.00729)

[![Gecoördineerd leren in maand 18](assets/ai-sovereignty-lab.jpg)](https://kimphuctran.github.io/ai-sovereignty-lab/?lang=nl)

De doorgetrokken lijn toont herbruikbare procedures, de stippellijn de referentie. Kies de maand met de schuifregelaar. Van 100 gesimuleerde incidenten worden er 94,3 ontdekt en leiden er 64,9 tot een veilige overstap. Het voordeel van 44,8 procentpunt combineert leren, bestuur en de beschikbaarheid van een alternatief.

## Drie experimenten

1. **Alleen kennisbehoud en kennisdeling**, maand 18. Elk netwerk begint met vier procedures, krijgt vier kansen per maand en verliest maandelijks 5% van zijn capaciteit. Verhoog behoud en kennisdeling van elk 50% naar 80% en 85%. De verwachte voorraad stijgt van 13,6 naar 34,4 procedures. Bij gelijk bestuur stijgt de kans op een veilige overstap binnen 30 dagen van 20,1% naar 27,9%.
2. **Bevoegdheid zonder alternatief**. Maak de terugvaloptie beter beschikbaar en bekijk de laatste stap.
3. **Alternatief zonder bevoegdheid**. Herstel het beslissingsrecht en verminder daarna de bescherming van tegenspraak. Welke stap belemmert nu de actie?

De CSV bevat de maanden 0 tot 24, met elke maand een nieuw incident en cumulatieve kansen tussen 0 en 1.

## Model en beperkingen

Dit onderwijsmodel is geïnspireerd op vergelijking (2) en paragraaf 4.2 van [het artikel](https://arxiv.org/abs/2606.00729). Het scenario en de parameters zijn gesimuleerd en niet klinisch of beleidsmatig gekalibreerd. Gebruik fracties voor de percentages.

    C(t+1) = (1 − loss) C(t) + opportunities × retention × sharing
    P(detection) = 1 − exp(−C(t)/12)
    P(safe switch) = P(detection) × voice × authority × fallback

C is een verwacht aantal. Detectie volgt uit een Poissonmodel met gemiddelde C/12. Elke volgende factor geldt op voorwaarde dat de eerdere stappen zijn bereikt. De schaal van 12, de termijn van 30 dagen en de verplichte stappen zijn modelkeuzes. Andere correctieroutes kunnen de uitkomst veranderen.

## Offline gebruik en controle

Open [index.html](https://github.com/kimphuctran/ai-sovereignty-lab/raw/refs/heads/master/index.html) in een browser. Engels is de standaardtaal. Het menu behoudt scenario, instellingen en maand. De CSV-koppen blijven Engels.

`?lang=en` · `?lang=fr` · `?lang=nl` · `?lang=vi`

Pas de vergelijkingen aan in `model.js`, de scenario’s in `ui.js` en de vormgeving in `template.html`. De tests bestrijken 128 grenscombinaties.

    python3 build.py
    node test.js
    node test-ui.js

## Te toetsen hypothese

[AI-soevereiniteit, vergelijking (1), §6.1](https://arxiv.org/abs/2606.00729). Informatie moet doorstromen, procedures moeten personeelswisselingen overleven en gerechtvaardigde bezwaren moeten lonen. Deze mechanismen vullen elkaar aan. Hun symbolische som is geen score. Corrigeren netwerken die ze combineren bij gelijke middelen, bevoegdheden en alternatieven meer incidenten binnen 30 dagen? Daarvoor zijn onafhankelijke incidentgegevens nodig.

Kim Phuc Tran. [Who Can Change Course? An Integrative Review of AI Sovereignty and Collective Learning Capacity](https://arxiv.org/abs/2606.00729). *AI & Society*, in press.

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)

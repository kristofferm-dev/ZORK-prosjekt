///////////////////////////////// OPPSETT OG HENTING AV ID /////////////////////////////////


const tekst = document.getElementById("eventyrtekst");
const cTekst = document.getElementById("konsekvensTekst");
const aTekst = document.getElementById("avslutningsTekst");
const inventory = document.getElementById("inventory");
const extraText = document.getElementById("ekstraTekst");
const img = document.querySelector("#eventyrBilde");

document.querySelectorAll('button')[1].style.visibility = "hidden";

const state = {
    hasKnife: false,
    survivorFound: false,
    bloodthirst: false,
    hasShield: false,
    coveredInBlood: false,
    hasSword: false,
    hasBandage: false,
    bossInfo: false,
    scoutConvinceFailed: false,
    snuckIn: false,
    injured: false,
    killedLeader: false,
    sparedLeader: false,
    loseFight: false
};

///////////////////////////////// RYGGSEKK /////////////////////////////////


let ryggsekk = [];

function visInventory() {
    if (ryggsekk.length === 0) {
        inventory.textContent = "Ryggsekken er din tom."
    }
    else {
        inventory.textContent = "Ryggsekken inneholder: " + ryggsekk.join(", ");
    }
}


///////////////////////////////// SCENE 1 | Landsby /////////////////////////////////


function restart() {
    img.src = "images/village.jpg";
    tekst.textContent = "Du starter i landsbyen din rett etter angrepet er ferdig. Lederen til Nordiska beordrer armeen hans til å flykte tilbake til landsbyen dems. Alt er ødelagt. Det ligger lik overalt. Men du gidder ikke å syntes synd på deg selv. Det endrer ingenting uansett. Du må finne denne lederen og passe på at han får som fortjent for alt han har ødelagt for deg.";
    cTekst.textContent = "";
    aTekst.textContent = "";
    extraText.textContent = "Hva gjør du?"

    ryggsekk = [];

    state.hasKnife = false;
    state.survivorFound = false;
    state.bloodthirst = false;
    state.hasShield = false;
    state.coveredInBlood = false;
    state.hasSword = false;
    state.hasBandage = false;
    state.bossInfo = false;
    state.scoutConvinceFailed = false;
    state.snuckIn = false;
    state.injured = false;
    state.killedLeader = false;
    state.loseFight = false;

    document.querySelectorAll('button')[0].style.visibility = "visible";
    document.querySelectorAll('button')[1].style.visibility = "visible";
    document.querySelectorAll('button')[2].style.visibility = "visible";

    document.querySelectorAll('button')[0].textContent = "Søk rundt i skrotet";
    document.querySelectorAll('button')[1].style.visibility = "hidden";
    document.querySelectorAll('button')[2].textContent = "Følg sporene til Nordiska umiddelbart";
    document.querySelectorAll('button')[0].setAttribute('onclick', "choosePathLeft()");
    document.querySelectorAll('button')[1].setAttribute('onclick', "");
    document.querySelectorAll('button')[2].setAttribute('onclick', "choosePathRight()");
}


function choosePathLeft() {
    ryggsekk.push("Rusten Kniv");
    state.hasKnife = true;
    Forest1();
}

function choosePathRight() {
    state.bloodthirst = true;
    Forest1();
}


//////////////////////////////////////////// SCENE 2 | Skog /////////////////////////////////


function Forest1() {
    if (state.hasKnife === true) {
        tekst.textContent = "Du finner en rusten men fortsatt skarp kniv i skrotet. Du legger den i ryggsekken din per nå. Du beveger deg videre og går gjennom ruinene. Du finner et delvis brent kart i ruinene. Det viser område rundt Svarthaug. Et merke er tegnet ved en gammel utkikkspost i skogen."
    }
    else if (state.bloodthirst === true) {
        tekst.textContent = "Du ignorerer ruinene bak deg. De døde kan ikke hjelpes, men de som gjorde dette? De puster fortsatt. Det er nok for deg. Sporene etter Nordiska er tydelige: tunge støvler, slepemerker etter våpen, bloddråper som drypper fra noen som ikke kom uskadd fra angrepet. Du kjenner pulsen slå hardere. Sinne gjør deg lett i kroppen. Du følger sporene uten å tenke. Ingen plan. Ingen frykt. Bare en brennende trang til å finne dem — og rive dem i stykker. Lyden av stemmer bærer gjennom trærne foran deg. Du er nær. Altfor nær. Perfekt."
    }
    img.src = "images/forest.jpg";

    document.querySelectorAll('button')[0].style.visibility = "hidden";
    document.querySelectorAll('button')[1].style.visibility = "visible";
    document.querySelectorAll('button')[1].textContent = "Les videre";
    document.querySelectorAll('button')[2].style.visibility = "hidden";
    document.querySelectorAll('button')[0].setAttribute('onclick', "");
    document.querySelectorAll('button')[1].setAttribute('onclick', "LookoutPost()");
    document.querySelectorAll('button')[2].setAttribute('onclick', "");
}



//////////////////////////////////////////// SCENE 3 | UTKIKKSPOST ////////////////////////////////////////////


function LookoutPost() {

    img.src = "images/outpost.jpg";

    tekst.textContent = "Du følger stien dypere inn i skogen. Trærne står tettere her, og lyset slipper nesten ikke gjennom. Etter en stund ser du konturene av en gammel utkikkspost. Den er delvis kollapset, men du ser fotavtrykk, knuste greiner, og fersk aske fra et bål. Noen har vært her nylig. Kanskje de fortsatt er i nærheten. Du kjenner at dette stedet kan gi deg svar… eller problemer."

    if (state.hasKnife) {
        cTekst.textContent = "Du kommer til utkikksposten. Med kniven i hånden føler du deg litt tryggere. Sporene rundt posten viser at noen nylig har vært her.";
    }
    else if (state.survivorFound) {
        cTekst.textContent = "Du kommer til utkikksposten. Den overlevende du fant tidligere følger etter deg på avstand. Sporene rundt posten viser at noen nylig har vært her.";
    }
    else if (state.bloodthirst) {
        cTekst.textContent = "Du stormer inn i området rundt utkikksposten. Sporene er ferske. Du kjenner blodet bruse. Du er nær dem.";

    }

    document.querySelectorAll('button')[0].style.visibility = "hidden";
    document.querySelectorAll('button')[1].style.visibility = "visible";
    document.querySelectorAll('button')[2].style.visibility = "hidden";

    document.querySelectorAll('button')[0].textContent = "";
    document.querySelectorAll('button')[1].textContent = "Følg sporene som leder bort fra posten";
    document.querySelectorAll('button')[2].textContent = "";
    document.querySelectorAll('button')[0].setAttribute('onclick', "");
    document.querySelectorAll('button')[1].setAttribute('onclick', "inspectPost()");
    document.querySelectorAll('button')[2].setAttribute('onclick', "");

}

function inspectPost() {
    tekst.textContent = "Du finner et lite skjold laget ut av tre, det virker som denne er sterk nok til å ta et slag uten at du tar skade. Du finner også en bandasje og noe slags desinfiseringsmiddel.";
    ryggsekk.push("Tre skjold");
    ryggsekk.push("Bandasje");
    ryggsekk.push("Desinfeksjonsmiddel");
    state.hasShield = true;
    state.hasBandage = true;
    cTekst.textContent = "Mens du går videre, så ser du noen lette spor på bakken. Det ser ut som noen har blødd og gått videre.";

    document.querySelectorAll('button')[0].style.visibility = "hidden";
    document.querySelectorAll('button')[1].textContent = "Følg sporene";
    document.querySelectorAll('button')[2].style.visibility = "hidden";
    document.querySelectorAll('button')[0].setAttribute('onclick', "");
    document.querySelectorAll('button')[1].setAttribute('onclick', "scout()");
    document.querySelectorAll('button')[2].setAttribute('onclick', "");
}

//////////////////////////////////////////// SCENE 4 | SPEIDER ////////////////////////////////////////////


function scout() {

    img.src = "images/scoutlair.jpg";

    tekst.textContent = "Du følger sporene videre og møter en speider fra fienden. Han sitter inntil et tre og hviler. Det ser ut som at han har blitt skikkelig skadet i magen og at han ikke kommer til å overleve uten hjelp.";
    cTekst.textContent = "";
    document.querySelectorAll('button')[0].style.visibility = "visible";
    document.querySelectorAll('button')[2].style.visibility = "visible";

    document.querySelectorAll('button')[0].textContent = "Overbevis han om å gi deg info";
    document.querySelectorAll('button')[1].textContent = "True han for å få info";
    document.querySelectorAll('button')[2].textContent = "Drepe han og ta det han har";
    document.querySelectorAll('button')[0].setAttribute('onclick', "convinceScout()");
    document.querySelectorAll('button')[1].setAttribute('onclick', "threatenScout()");
    document.querySelectorAll('button')[2].setAttribute('onclick', "killScout()");

    if (state.hasBandage) {
        document.querySelectorAll('button')[0].textContent = "Tilby bandasje og desinf. for info";
    }
    else if (state.bloodthirst) {
        document.querySelectorAll('button')[0].textContent = "(Valg utilgjengelig)";
        document.querySelectorAll('button')[0].setAttribute('onclick', "");
    }
}

function convinceScout() {
    if (state.hasBandage) {
        tekst.textContent = "Du tilbyr å gi han en bandasje og desinfeksjonsmiddelet ditt og han gir deg info om et svak punkt til lederen til Nordiska. Han gir deg også et kart som viser hvor hovedbasen til Nordiska ligger. Du samler deg og begynner å gå mot basen.";
        state.bossInfo = true;
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
    }
    else if (state.scoutConvinceFailed) {
        tekst.textContent = "Det ser ikke ut som at du får overbevist han.";
    }
    else {
        tekst.textContent = "Du prøver å overbevise han, men han er ikke noe interessert i noe av det du har å si.";
        state.scoutConvinceFailed = true;
    }

    document.querySelectorAll('button')[0].textContent = "Snik deg inn gjennom en sidegang";
    document.querySelectorAll('button')[1].style.visibility = "hidden";
    document.querySelectorAll('button')[2].textContent = "Skap en avledning";
    document.querySelectorAll('button')[0].setAttribute('onclick', "sneakIn()");
    document.querySelectorAll('button')[1].setAttribute('onclick', "");
    document.querySelectorAll('button')[2].setAttribute('onclick', "createDiversion()");

    img.src = "images/castlegate.jpg";
}

function threatenScout() {
    if (state.bloodthirst) {
        state.bossInfo = true;
        tekst.textContent = "Du truer han med å si at du skal rive han lem fra lem om han ikke gir deg noe av verdi. Han ser sinne i øynene dine og skjønner at du ikke bløffer. Han gir deg informasjon om et svak punkt til lederen til Nordiska. Han gir deg også et kart som viser hvor hovedbasen til Nordiska ligger. Du samler deg og begynner å gå mot basen.";
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
    }
    else if (state.hasSword) {
        state.bossInfo = true;
        tekst.textContent = "Du truer med å drepe han med sverdet ditt om han ikke gir deg noe av verdi. Det tar ikke ett sekund engang før han blir redd for livet. Han gir deg informasjon om et svak punkt til lederen til Nordiska. Han gir deg også et kart som viser hvor hovedbasen til Nordiska ligger. Du samler deg og begynner å gå mot basen.";
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
    }
    else if (state.hasKnife) {
        state.bossInfo = true;
        tekst.textContent = "Du truer med å drepe han med kniven din om han ikke gir deg noe av verdi. Det tar ikke ett sekund engang før han blir redd for livet. Han gir deg informasjon om et svak punkt til lederen til Nordiska. Han gir deg også et kart som viser hvor hovedbasen til Nordiska ligger. Du samler deg og begynner å gå mot basen.";
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
    }
    else {
        state.bossInfo = true;
        tekst.textContent = "Du truer han med å gjøre døden hans enda mer smertefull om han ikke gir deg noe av verdi. Frykt fyller øynene hans. Han gir deg informasjon om et svak punkt til lederen til Nordiska. Han gir deg også et kart som viser hvor hovedbasen til Nordiska ligger. Du samler deg og begynner å gå mot basen.";
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
    }

    document.querySelectorAll('button')[0].textContent = "Snik deg inn gjennom en sidegang";
    document.querySelectorAll('button')[1].style.visibility = "hidden";
    document.querySelectorAll('button')[2].textContent = "Skap en avledning";
    document.querySelectorAll('button')[0].setAttribute('onclick', "sneakIn()");
    document.querySelectorAll('button')[1].setAttribute('onclick', "");
    document.querySelectorAll('button')[2].setAttribute('onclick', "createDiversion()");

    img.src = "images/castlegate.jpg";
}

function killScout() {
    if (state.bloodthirst && state.hasSword) {
        tekst.textContent = "Du halshugger han med sverdet ditt, men før du gjør noe videre, så sjekker du lommene hans og finner et kart som viser hvor hovedbasen til Nordiska ligger. Nå... Nå kan du få ut litt sinne. Du hakker speideren i fillebiter med sverdet ditt. Slag etter slag etter slag, til han er bare en liten blod kladd. Du føler deg fantastisk, men det er fortsatt ikke nok. Du samler deg og går så raskt som du kan mot hovedbasen til Nordiska.";
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
        state.coveredInBlood = true;
    }
    else if (state.bloodthirst && state.hasKnife) {
        tekst.textContent = "Du stikker han i halsen med kniven din. Mens han blør ut sjekker du lommene hans og finner et kart som viser hvor hovedbasen til Nordiska ligger. Nå... Nå kan du få ut litt sinne. Du tar kniven i begge hender og stikker han i brystet. Så igjen... Så igjen, så igjen så igjen såigjen såigjensåigjensåigjensåigjensåigjensåigjensåigjensåigjensåigjen... Du mister tellingen på hvor mange ganger du stikker han. Du føler deg fantastisk, men det er fortsatt ikke nok. Du samler deg og går så raskt som du kan mot hovedbasen til Nordiska.";
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
        state.coveredInBlood = true;
    }
    else if (state.hasSword) {
        state.bloodthirst = true;
        state.coveredInBlood = true;
        tekst.textContent = "Du halshugger han med sverdet ditt, det er ferdig fort. Du føler deg... sterk.  Du merker at det føles godt å få en liten smak på hevnen du har lengtet etter. Du sjekker lommene til speideren og du finner et kart på han som viser hvor hovedbasen til Nordiska ligger. Du samler deg og begynner å gå mot basen.";
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
    }
    else if (state.hasKnife) {
        state.bloodthirst = true;
        state.coveredInBlood = true;
        tekst.textContent = "Du stikker han i halsen med kniven din. Speideren ser deg i øynene med frykt i mens han blør ut. Du føler deg... mektig. Du merker at det føles godt å få en liten smak på hevnen du har lengtet etter. Du sjekker lommene til speideren og du finner et kart på han som viser hvor hovedbasen til Nordiska ligger. Du samler deg og begynner å gå mot basen.";
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
    }
    else if (!state.bloodthirst) {
        state.bloodthirst = true;
        state.coveredInBlood = true;
        tekst.textContent = "Du ser speideren i øynene og han skjønner hva som kommer videre. Du slår han så hardt du kan i hodet slik at han besvimer. Etter han har besvimt, så sparker du han så hardt du kan i ansiktet, men det er ikke nok. Du sparker han igjen, og igjen. Til ansiktet hans er ugjenkjennelig. Du merker det er godt å få en liten smak på hevnen du lengter etter. Du sjekker lommene til speideren og du finner et kart på han som viser hvor hovedbasen til Nordiska ligger. Du samler deg og begynner å gå mot basen.";
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
    }
    else if (state.bloodthirst) {
        state.coveredInBlood = true;
        tekst.textContent = "Du knekker knokene dine og før speideren får sagt noe, så slår du han så hardt du kan i ansiktet. Et par av tennene hans flyr ut av kjeften. Men du er langt fra ferdig. Du sparker han rett i såret hans. Han skriker av smerten, men du slår han hardt i trynet så han holder kjeft. Du setter deg over han og slår han igjen og igjen og igjen. Tiden går forbi. Du aner ikke hvor mange ganger du har slått han, men han er død. Du kjenner at det er deilig å få fått ut litt av sinnet ditt, men du krever fortsatt mer. Du sjekker lommene til speideren og du finner et kart på han som viser hvor hovedbasen til Nordiska ligger. Du samler deg og begynner å gå mot basen.";
        cTekst.textContent = "Du kommer deg fram til basen og står foran porten.";
    }

    document.querySelectorAll('button')[0].textContent = "Snik deg inn gjennom en sidegang";
    document.querySelectorAll('button')[1].style.visibility = "hidden";
    document.querySelectorAll('button')[2].textContent = "Skap en avledning";
    document.querySelectorAll('button')[0].setAttribute('onclick', "sneakIn()");
    document.querySelectorAll('button')[1].setAttribute('onclick', "");
    document.querySelectorAll('button')[2].setAttribute('onclick', "createDiversion()");

    img.src = "images/castlegate.jpg";
}


//////////////////////////////////////////// SCENE 5 | PORTEN TIL BASEN ////////////////////////////////////////////


function sneakIn() {

    tekst.textContent = "Du holder deg lavt og følger skyggen av murveggen. En svak trekk bærer med seg lukten av våt jord og brent treverk. Du kjenner igjen beskrivelsen du fikk tidligere — en smal serviceinngang bak festningen. En vakt står med ryggen til. Han gjesper. Du har et vindu på noen få sekunder. Dette er den tryggeste veien inn… hvis du holder hodet kaldt.";

    if (state.hasKnife) {
        cTekst.tekst = "Du tar ut vakten med kniven din uten at noen oppdager deg.";
    }
    else if (state.hasSword) {
        cTekst.textContent = "Du tar ut vakten med sverdet ditt før noen oppdager deg.";
    }
    else {
        cTekst.textContent = "Du tar muligheten og sniker deg inn forbi vakten.";
    }

    document.querySelectorAll('button')[0].style.visibility = "hidden";
    document.querySelectorAll('button')[1].style.visibility = "visible";
    document.querySelectorAll('button')[2].style.visibility = "hidden";

    document.querySelectorAll('button')[1].textContent = "Les videre";
    document.querySelectorAll('button')[1].setAttribute('onclick', "leaderConfrontation()");
}

function createDiversion() {
    tekst.textContent = "Du trekker deg tilbake noen meter og ser deg rundt. Festningen er gammel, og skogen tett. Det skal ikke mye til for å få vaktene til å tro at noe truer dem fra feil retning. Du finner en løs stein, et råttent trestykke og en gammel metallring i bakken. Med noen raske bevegelser setter du sammen en improvisert felle. Et høyt brak runger gjennom skogen. Vaktene roper. Noen løper mot lyden. Porten står igjen med bare én mann.";

    if (state.bloodthirst) {
        cTekst.textContent = "Du vurderer å angripe vakten som blir igjen... men du holder deg i skinnet. Du merker at du får litt bedre kontroll på deg selv.";
    }

    document.querySelectorAll('button')[0].style.visibility = "hidden";
    document.querySelectorAll('button')[1].style.visibility = "visible";
    document.querySelectorAll('button')[2].style.visibility = "hidden";

    document.querySelectorAll('button')[1].textContent = "Les videre";
    document.querySelectorAll('button')[1].setAttribute('onclick', "leaderConfrontation()");
}


//////////////////////////////////////////// SCENE 6 | CONFRONTATION WITH LEADER ////////////////////////////////////////////


function leaderConfrontation() {

    img.src = "images/leader.jpg";

    if (state.snuckIn) {
        tekst.textContent = "Du beveger deg lydløst gjennom korridoren. Ingen vakter. Ingen rop. Bare den tunge stillheten som ligger over festningen som et teppe. Foran deg står en stor dør av mørkt tre, dekorert med et symbol du kjenner altfor godt. Du legger hånden på håndtaket. Det er varmt. Noen er der inne. Du åpner døren uten en lyd.";
    }
    else if (state.injured) {
        tekst.textContent = "Du halter gjennom korridoren. Blod drypper fra armen din, og hvert steg brenner. Du hører vakter rope i det fjerne — de leter etter deg. Du finner døren. Den du har sett for deg helt siden landsbyen brant. Du presser den opp med siste rest av styrke.";
    }
    else {
        tekst.textContent = "Du puster tungt, men du står fortsatt. Festningen er stille nå, men du vet det ikke varer lenge. Du finner døren som må føre til lederens kammer. Lyset under dørsprekken avslører at noen er våken der inne. Du skyver døren opp.";
    }
    cTekst.textContent = "Rommet er større enn du forventet. Et massivt bord står midt i det, dekket av kart, våpen og halvskrevne ordrer. Og der — ved enden av bordet — står han. Lederen av Nordiska. Han snur seg sakte mot deg. Øynene hans er rolige, nesten slitne. “Så du overlevde,” sier han. “Jeg antar du er her for hevn.” Han legger hånden på sverdet sitt, men trekker det ikke. “Før du gjør noe dumt… hør på meg.”";

    document.querySelectorAll('button')[0].style.visibility = "visible";
    document.querySelectorAll('button')[2].style.visibility = "visible";

    document.querySelectorAll('button')[0].textContent = "Angrip han umiddelbart";
    document.querySelectorAll('button')[1].textContent = "Hør hva han har å si";
    document.querySelectorAll('button')[2].textContent = "Tving han til å kjempe";
    document.querySelectorAll('button')[0].setAttribute('onclick', "instantAttack()");
    document.querySelectorAll('button')[1].setAttribute('onclick', "hearOutLeader()");
    document.querySelectorAll('button')[2].setAttribute('onclick', "forceLeaderToFight()");
}

function instantAttack() {

    document.querySelectorAll('button')[0].style.visibility = "hidden";
    document.querySelectorAll('button')[1].textContent = "Les videre";
    document.querySelectorAll('button')[2].style.visibility = "hidden";
    document.querySelectorAll('button')[0].setAttribute('onclick', "");
    document.querySelectorAll('button')[1].setAttribute('onclick', "ending()");
    document.querySelectorAll('button')[2].setAttribute('onclick', "");

    if (state.injured) {
        tekst.textContent = "Du kaster deg frem, men kroppen din svikter deg. Lederen parerer enkelt. Du kjenner et slag mot brystet, og du faller bakover. Du prøver å reise deg, men beina dine bærer deg ikke. Han står over deg nå. “Du burde aldri ha kommet hit alene,” sier han stille. Et siste glimt av lys. Så mørke.";
        state.loseFight = true;
        cTekst.textContent = "";
    }
    else if (state.bloodthirst) {
        tekst.textContent = "Du rekker ikke engang å tenke. Kroppen din beveger seg før du selv gjør det. Du stormer frem, og et brøl du ikke kjenner igjen som ditt eget river seg løs fra halsen din. Lederen prøver å løfte sverdet, men du slår det ut av hånden hans med en kraft som overrasker dere begge. Han faller bakover. Du kaster deg over ham. Slagene dine er ikke presise. De er ikke kontrollerte. De er ikke menneskelige. Når du endelig stopper, er det ikke lenger en mann under deg. Bare stillhet. Og du kjenner… ingenting. Ingenting annet enn tomhet.";
        state.killedLeader = true;
        cTekst.textContent = "";
    }
    else if (state.hasSword) {
        tekst.textContent = "Du kaster deg frem, men du gjør det med kontroll. Med fokus. Lederen rekker å løfte sverdet, men du er raskere. Du glir inn under slaget hans og presser sverdet ditt inn mellom ribbeina hans. Han gisper, overrasket. “Så… det ender slik,” hvisker han. Du holder ham fast til kroppen hans blir tung og stille. Du reiser deg. Hendene dine skjelver, men du vet at du gjorde det du kom hit for. Og du gjorde det på dine egne premisser.";
        state.killedLeader = true;
        cTekst.textContent = "";
    }
    else if (state.hasKnife) {
        tekst.textContent = "Du kaster deg frem, men du gjør det med kontroll. Med fokus. Lederen rekker å løfte sverdet, men du er raskere. Du glir inn under slaget hans og presser kniven din inn mellom ribbeina hans. Han gisper, overrasket. “Så… det ender slik,” hvisker han. Du holder ham fast til kroppen hans blir tung og stille. Du reiser deg. Hendene dine skjelver, men du vet at du gjorde det du kom hit for. Og du gjorde det på dine egne premisser.";
        state.killedLeader = true;
        cTekst.textContent = "";
    }

}

function hearOutLeader() {
    cTekst.textContent = "";

    document.querySelectorAll('button')[0].textContent = "Drep lederen av Nordiska";
    document.querySelectorAll('button')[1].style.visibility = "hidden";
    document.querySelectorAll('button')[2].textContent = "Vis lederen av Nordiska nåde";
    document.querySelectorAll('button')[0].setAttribute('onclick', "chooseKill()");
    document.querySelectorAll('button')[1].setAttribute('onclick', "");
    document.querySelectorAll('button')[2].setAttribute('onclick', "chooseSpare()");

    if (state.injured) {
        tekst.textContent = "Du synker ned på kne. Smerten er for mye. Lederen ser på deg, og for første gang virker han… menneskelig. “Du trenger hjelp,” sier han. Han legger fra seg sverdet og går sakte mot deg. “Jeg kan få tak i en lege. Du trenger ikke dø her.” Du ser inn i øynene hans. Og du ser ikke en monster. Du ser en mann som har gjort forferdelige ting. Men også en mann som kanskje angrer.";
        state.sparedLeader = true;

        document.querySelectorAll('button')[0].style.visibility = "hidden";
        document.querySelectorAll('button')[1].textContent = "Les videre";
        document.querySelectorAll('button')[2].style.visibility = "hidden";
        document.querySelectorAll('button')[0].setAttribute('onclick', "");
        document.querySelectorAll('button')[1].setAttribute('onclick', "ending()");
        document.querySelectorAll('button')[2].setAttribute('onclick', "");

    }
    else if (state.bloodthirst) {
        tekst.textContent = "Du senker våpenet, bare litt. Lederen ser overrasket ut, men han skjuler det raskt. “Jeg forventet ikke at du ville lytte,” sier han. Han forteller om splittelser i egne rekker. Om soldater som ikke fulgte ordre. Om et angrep som gikk langt utover det han hadde planlagt. “Jeg kan ikke gjøre det ugjort,” sier han. “Men du kan velge å ikke bli som oss.” Du kjenner sinnet brenne i brystet ditt… men også noe annet. En mulighet. En vei ut som ikke ender med blod.";

        document.querySelectorAll('button')[0].textContent = "Drep lederen av Nordiska";
        document.querySelectorAll('button')[1].style.visibility = "hidden";
        document.querySelectorAll('button')[2].textContent = "Vis lederen av Nordiska nåde";
        document.querySelectorAll('button')[0].setAttribute('onclick', "chooseKill()");
        document.querySelectorAll('button')[1].setAttribute('onclick', "");
        document.querySelectorAll('button')[2].setAttribute('onclick', "chooseSpare()");

    }
}

function chooseKill() {
    state.killedLeader = true;
    tekst.textContent = "Du står stille en stund etter at han er ferdig med å snakke. Ordene hans henger i luften som støv i sollys. “Jeg prøvde å stoppe dem,” sier han. “Jeg gjorde feil. Men hevn vil ikke gi deg livet ditt tilbake.” Du kjenner noe i brystet. Ikke tvil. Ikke medfølelse. Bare en tung, stille visshet. “Kanskje ikke,” sier du. “Men det vil gi meg ro.” Han lukker øynene, som om han allerede vet hva som kommer. Du går frem. Ett steg. To. Han åpner øynene igjen, og for første gang ser du frykt der. Ikke for døden — men for hva du er i ferd med å bli. Du løfter våpenet. “Jeg håper du finner fred,” sier han. “Det gjør jeg,” svarer du. Slaget er raskt. Rent. Han faller uten et ord. Stillheten som følger er ikke tom. Den er tung. Du vet at du kunne valgt annerledes. Men dette var veien du tok.";

    document.querySelectorAll('button')[0].style.visibility = "hidden";
    document.querySelectorAll('button')[1].style.visibility = "visible";
    document.querySelectorAll('button')[1].textContent = "Les videre";
    document.querySelectorAll('button')[2].style.visibility = "hidden";
    document.querySelectorAll('button')[0].setAttribute('onclick', "");
    document.querySelectorAll('button')[1].setAttribute('onclick', "ending()");
    document.querySelectorAll('button')[2].setAttribute('onclick', "");
}

function chooseSpare() {
    state.sparedLeader = true;
    tekst.textContent = "Du står lenge uten å si noe. Han ser på deg, ikke med hat, men med en slags sliten aksept. “Gjør det,” sier han. “Jeg fortjener det.” Du ser på ham. På mannen som ødela alt. På mannen som tok fra deg alt du elsket. Og likevel… Du kjenner at noe i deg stritter imot. Ikke svakhet. Ikke frykt. Men styrke. “Nei,” sier du. “Jeg dreper deg ikke.” Han blunker, overrasket. “Hvorfor?” “Fordi jeg nekter å bli som deg.” Han senker skuldrene. Det er som om en byrde faller av ham. “Du er sterkere enn jeg noen gang var,” sier han stille. Du snur deg mot døren. “Dette er ikke tilgivelse,” sier du. “Dette er frihet. Min, ikke din.” Du går ut av rommet uten å se deg tilbake. For første gang siden landsbyen brant, føles det som om du kan puste igjen.";

    document.querySelectorAll('button')[0].style.visibility = "hidden";
    document.querySelectorAll('button')[1].style.visibility = "visible";
    document.querySelectorAll('button')[1].textContent = "Les videre";
    document.querySelectorAll('button')[2].style.visibility = "hidden";
    document.querySelectorAll('button')[0].setAttribute('onclick', "");
    document.querySelectorAll('button')[1].setAttribute('onclick', "ending()");
    document.querySelectorAll('button')[2].setAttribute('onclick', "");
}

function forceLeaderToFight() {

    cTekst.textContent = "";

    document.querySelectorAll('button')[0].style.visibility = "hidden";
    document.querySelectorAll('button')[1].textContent = "Les videre";
    document.querySelectorAll('button')[2].style.visibility = "hidden";
    document.querySelectorAll('button')[0].setAttribute('onclick', "");
    document.querySelectorAll('button')[1].setAttribute('onclick', "ending()");
    document.querySelectorAll('button')[2].setAttribute('onclick', "");

    if (state.injured) {
        tekst.textContent = "Du løfter hendene, klar til å kjempe. Men kroppen din er ferdig. Han ser det. “Dette er ikke en kamp,” sier han stille. Han gjør det raskt. Du faller. Og alt blir mørkt.";
    }
    else if (state.bloodthirst) {
        tekst.textContent = "Du sier du vil ha en duell. Men når han reiser seg, skjer noe i deg. Du klarer ikke vente. Du stormer frem før han er klar. Du river sverdet ut av hånden hans og kaster ham i bakken. Du slår. Og slår. Og slår. Du hører ikke ropene hans. Du hører bare ditt eget raseri.";
        state.killedLeader = true;
    }
    else if (state.hasShield) {
        tekst.textContent = "Du løfter skjoldet og peker mot ham. “Reis deg. Du skal dø stående.” Han nikker. Duellen er intens, men du har fordelen. Skjoldet tar slagene hans, og du presser ham bakover. Til slutt får du inn et avgjørende slag. Han faller på kne. “Gjør det,” sier han. Du gjør det — raskt, rent, uten hat.";
        state.killedLeader = true;
    }
    else if (state.hasSword) {
        tekst.textContent = "Du står klar, men du vet du er i underlegenhet. Han angriper først. Du blokkerer så godt du kan, men slaget sender deg bakover. Du kaster deg frem og får inn et kutt på armen hans. Han brøler. Du kjemper videre, men hvert slag gjør vondt. Til slutt får du inn et dødelig støt — men du faller sammen etterpå. Du vant. Men du kjenner at noe i deg døde sammen med ham.";
        state.killedLeader = true;
    }
    else if (state.hasKnife) {
        tekst.textContent = "Du står klar, men du vet du er i underlegenhet. Han angriper først. Du blokkerer så godt du kan, men slaget sender deg bakover. Du kaster deg frem og får inn et kutt på armen hans. Han brøler. Du kjemper videre, men hvert slag gjør vondt. Til slutt får du inn et dødelig støt — men du faller sammen etterpå. Du vant. Men du kjenner at noe i deg døde sammen med ham.";
        state.killedLeader = true;
    }
    else {
        tekst.textContent = "Du løfter hendene, klar til å kjempe. Men du er uforberedt. Han ser det. “Dette er ikke en kamp,” sier han stille. Han gjør det raskt. Du faller. Og alt blir mørkt.";
        state.loseFight = true;
    }
}


//////////////////////////////////////////// SCENE 7 | ENDING ////////////////////////////////////////////


function ending() {

    img.src = "images/ending.jpg";

    if (state.loseFight) {
        tekst.textContent = "Du kjenner gulvet under deg. Det er kaldt. Hardt. Du prøver å reise deg, men kroppen din svarer ikke. Lyset i rommet flimrer. Du hører stemmen hans, langt borte. “Det trengte ikke å ende slik,” sier han.";
        cTekst.textContent = "Du ser sverdet hans heve seg. Du lukker øynene. Ikke av frykt — men av tretthet. Du har kjempet så lenge. Nå er det over.";
        aTekst.textContent = "Mørket lukker seg rundt deg. Men i det siste øyeblikket ser du landsbyen din for deg. Ansiktene. Latteren. Livet du mistet. Og du håper — bare håper — at noen andre vil fullføre det du startet.";
    }
    else if (state.bloodthirst) {
        tekst.textContent = "Du står over kroppen hans. Pusten din er tung. Hendene dine skjelver. Men det er ikke av sorg. Det er av noe annet. Noe mørkt. Noe som har vokst i deg helt siden landsbyen brant.";
        cTekst.textContent = "Du ser ned på det du har gjort. Ikke en kamp. Ikke hevn. Bare slakt. Du prøver å kjenne tilfredsstillelse, men alt du kjenner er tomhet. Og et sug etter mer.";
        aTekst.textContent = "Du forlater rommet, men du forlater ikke mørket. Det følger etter deg. Det bor i deg nå. Og du vet, dypt inne, at du ikke er bedre enn de som ødela landsbyen din. Du er en av dem.";
    }
    else if (state.killedLeader) {
        tekst.textContent = "Stillheten i rommet er nesten overveldende. Du står der, med blod på hendene — men ikke mer enn nødvendig. Lederen ligger foran deg, enten død etter en rettferdig kamp, eller levende etter at du valgte å spare ham. Uansett hva du gjorde, kjenner du det: Du mistet ikke deg selv. Du lot ikke hatet styre deg. Du er fortsatt deg.";
        cTekst.textContent = "Du ser ned på kroppen hans. Det er ingen glede i dette. Ingen triumf. Bare en stille visshet om at du gjorde det du måtte — og at du gjorde det på en måte du kan leve med. Du snur deg og går. Landsbyen din er borte, men du er ikke borte med den. Når du går ut i den kalde natteluften, kjenner du en ny styrke i brystet. Du overlevde. Du tok hevn. Og du mistet ikke deg selv. Det er mer enn de fleste får.";
        aTekst.textContent = "";
    }
    else if (state.sparedLeader) {
        tekst.textContent = "Han ser på deg med et blikk du aldri trodde du skulle se i øynene hans: takknemlighet. “Du er bedre enn oss,” sier han. Du vet ikke om det er sant. Men du vet at du valgte en vei som ikke ender i mørke. Du forlater festningen med et hjerte som fortsatt er ditt eget.";
        cTekst.textContent = "";
    }

    extraText.textContent = "Da var du ferdig med eventyret! Ved å trykke på knappen under kan du starte på nytt om du vil :)"

    document.querySelectorAll('button')[0].style.visibility = "hidden";
    document.querySelectorAll('button')[1].textContent = "Start på nytt";
    document.querySelectorAll('button')[2].style.visibility = "hidden";
    document.querySelectorAll('button')[0].setAttribute('onclick', "");
    document.querySelectorAll('button')[1].setAttribute('onclick', "restart()");
    document.querySelectorAll('button')[2].setAttribute('onclick', "");
}
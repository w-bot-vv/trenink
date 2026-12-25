# Propojení appky s Garminem

Appka si sama stáhne běhy z Garmin Connect, kdykoli ji otevřeš. Všechno je zdarma.
Nastavuje se jednou, asi 10 minut, nejlépe na počítači.

Proč je potřeba převaděč: Garmin nedovolí, aby se na jeho API ptala stránka
v prohlížeči napřímo. Převaděč na Cloudflare dotaz jen přepošle a nic si neukládá.

## 1. Garmin klíč

1. Na počítači se přihlas na **connect.garmin.com** (na webu, ne v mobilní appce).
2. Otevři **https://connect.garmin.com/app/settings/personalApiToken**.
3. **Create Key** → odsouhlas podmínky → jako platnost vyber nejdelší možnost → **Create**.
4. Klíč se ukáže **jen jednou**. Zkopíruj si ho, budeš ho vkládat do appky.
   Nikomu ho neposílej, ani do chatu.

## 2. Převaděč na Cloudflare

1. Založ si účet na **dash.cloudflare.com** (zdarma, karta není potřeba).
2. Vlevo **Workers & Pages** → **Create** (nebo **Create application**).
3. Vyber šablonu **Hello World** → pojmenuj ho třeba `trenink-garmin` → **Deploy**.
4. Na stránce Workeru dej **Edit code**.
5. Celý obsah smaž a vlož tam obsah souboru `garmin/worker.js` z tohohle repa.
6. **Deploy**.
7. Zkopíruj adresu Workeru, vypadá jako `https://trenink-garmin.tvoje-jmeno.workers.dev`.

## 3. Propojení v appce

1. V appce na hlavní stránce ťukni na kartu **Běh tento týden** (nebo v **Plánu** na řádek **⌚ Garmin**).
2. Do **Převaděč** vlož adresu Workeru, do **Klíč** Garmin klíč.
3. **Propojit**. Appka hned stáhne běhy a ukáže, kolik jich přidala.

## Jak to funguje

- Synchronizuje se při otevření appky a při návratu do ní, nejvýš jednou za 15 minut.
  Ručně kdykoli přes **Synchronizovat teď**.
- Běhy (venku, pás, trail) se zapíšou jako běh s kilometry.
- Silový trénink z hodinek (Strength, HIIT, Cardio) se zapíše jako splněný gym.
  Série hodinky neposílají, takže se úrovně neposouvají. Když ten den trénink
  zapíšeš v appce, záznam z hodinek nahradí.
- Bere se všechno od týdne před startem běžeckého plánu, kolo a jiné aktivity ne.
- Ručně zapsaný běh téhož dne se nahradí tím z Garminu, aby se nezdvojil.
- Klíč je uložený jen v telefonu a nejde do zálohy. Po obnovení zálohy ho zadej znovu.
- Když klíč vyprší, appka napíše „Garmin klíč nefunguje“. Vytvoř nový (krok 1)
  a vlož ho v appce do pole **Klíč**.
- Převaděč pustí jen dotazy z adresy appky a jen na dva dotazy: získání tokenu
  a seznam aktivit. Nic jiného z tvého Garmin účtu přes něj nejde.

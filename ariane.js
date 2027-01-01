/* Ariane : interface commune à tous les projets (structure de la page et fonctionnement).
   Dans chaque projet, index.html charge ce fichier ; project.json et corpus/ sont lus dans le dossier du projet.
   ariane.css et img/logo-ariane.svg sont pris à côté de ce fichier, donc dans la même version. */
(function(){
var BASE=document.currentScript.src.replace(/[^\/]*$/,'');

// Bibliothèques (jsDelivr) : carte Leaflet 1.9, recherche MiniSearch 7, stemmer français Snowball
function css(href,done){var l=document.createElement('link');l.rel='stylesheet';l.href=href;if(done){l.onload=done;l.onerror=done}document.head.appendChild(l)}
function lib(src){var s=document.createElement('script');s.src=src;s.async=false;document.head.appendChild(s)}
css(BASE+'ariane.css',start);
css('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css');
lib('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js');
lib('https://cdn.jsdelivr.net/npm/minisearch@7/dist/umd/index.min.js');
lib('https://cdn.jsdelivr.net/npm/snowball-stemmers@0.6.0/snowball-stemmers.min.js');

// Structure de la page
var PAGE=`<header class="top">
  <div class="wrap topbar">
    <a class="brand logo" href="#accueil" title="Accueil" aria-label="Accueil"><img src="${BASE}img/logo-ariane.svg" width="168" height="21" alt="Accueil"></a>
    <nav class="main" aria-label="Navigation principale">
      <ul>
        <li><a href="#corpus" data-sec="corpus">Exploration</a></li>
        <li><a href="#visualisations" data-sec="viz">Visualisations</a></li>
        <li><a href="#index-personnes" data-sec="index">Index</a></li>
        <li><a href="#apropos" data-sec="apropos">À propos</a></li>
      </ul>
    </nav>
    <div class="lang" role="group" aria-label="Langue">
      <button type="button" data-lang="fr" aria-pressed="true">FR</button><span aria-hidden="true">|</span><button type="button" data-lang="en" aria-pressed="false">EN</button>
    </div>
  </div>
  <span class="ld-bar loading" aria-hidden="true"></span>
</header>

<div class="wrap"><div class="crumb" id="crumb" aria-hidden="true"></div><p class="langnote" id="langnote" role="status" hidden>English version in preparation: this page is not translated yet and is shown in French.</p></div>

<main class="wrap">
<!-- Affiché pendant la lecture du corpus, retiré ensuite -->
<p class="ph loading" role="status">Chargement du corpus…</p>

<!-- ACCUEIL -->
<section class="page" id="p-accueil" data-sec="accueil" data-crumb="Accueil">
  <h1 class="home-title" id="home-title"></h1>
  <p style="margin:0;color:var(--txt2);max-width:760px" id="home-desc"></p>
  <div class="kgrp"><h2 class="krow">Corpus</h2><div class="kpis">
    <div class="kpi"><div class="kl" id="k-ans-l">Période</div><div class="kv"><div class="kn" id="k-ans">–</div><div class="ks" id="k-ans-s"></div></div></div>
    <div class="kpi"><div class="kl" id="k-doc-l">Documents</div><div class="kv"><div class="kn" id="k-doc">–</div><div class="ks" id="k-doc-s"></div></div></div>
    <div class="kpi"><div class="kl" id="k-mots-l">Mots</div><div class="kv"><div class="kn" id="k-mots">–</div><div class="ks" id="k-mots-s"></div></div></div>
  </div></div>
  <div class="kgrp"><h2 class="krow">Métadonnées</h2><div class="kpis">
    <div class="kpi"><div class="kl" id="k-crit-l">Critiques</div><div class="kv"><div class="kn" id="k-crit">–</div><div class="ks" id="k-crit-s"></div></div></div>
    <div class="kpi"><div class="kl" id="k-per-l">Périodiques</div><div class="kv"><div class="kn" id="k-per">–</div><div class="ks" id="k-per-s"></div></div></div>
    <div class="kpi"><div class="kl" id="k-pub-l">Lieux de publication</div><div class="kv"><div class="kn" id="k-pub">–</div><div class="ks" id="k-pub-s"></div></div></div>
  </div></div>
  <div class="kgrp"><h2 class="krow">Entités</h2><div class="kpis">
    <div class="kpi"><div class="kl" id="k-pers-l">Personnes citées</div><div class="kv"><div class="kn" id="k-pers">–</div><div class="ks" id="k-pers-s"></div></div></div>
    <div class="kpi"><div class="kl" id="k-lieux-l">Lieux cités</div><div class="kv"><div class="kn" id="k-lieux">–</div><div class="ks" id="k-lieux-s"></div></div></div>
    <div class="kpi"><div class="kl" id="k-oeuv-l">Œuvres citées</div><div class="kv"><div class="kn" id="k-oeuv">–</div><div class="ks" id="k-oeuv-s"></div></div></div>
  </div></div>
  <div class="kgrp"><h2 class="krow">Catégories</h2><div class="kpis">
    <div class="kpi"><div class="kl" id="k-cat1-l">Catégorie</div><div class="kv"><div class="kn" id="k-cat1">–</div><div class="ks" id="k-cat1-s"></div></div></div>
    <div class="kpi"><div class="kl" id="k-cat2-l">Catégorie</div><div class="kv"><div class="kn" id="k-cat2">–</div><div class="ks" id="k-cat2-s"></div></div></div>
    <div class="kpi"><div class="kl" id="k-cat3-l">Catégorie</div><div class="kv"><div class="kn" id="k-cat3">–</div><div class="ks" id="k-cat3-s"></div></div></div>
  </div></div>
</section>

<!-- CORPUS : ARTICLES ET RECHERCHE -->
<section class="page" id="p-corpus" data-sec="corpus" data-crumb="Exploration">
  <form class="box" id="f-search" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:20px">
    <label for="mots" class="sr">Mots-clés</label>
    <span class="qwrap" style="flex:1 1 300px"><input id="mots" type="search" value="" placeholder="Mots-clés dans le texte des articles…" style="width:100%;height:42px" aria-describedby="mots-hint"><span class="qhint" id="mots-hint" aria-live="polite"></span></span>
    <button class="btn pri" style="min-height:42px">Rechercher</button>
    <button type="button" class="btn-ai ai-open" style="min-height:42px" disabled aria-disabled="true" title="Fonction momentanément désactivée">⚙ Interroger avec l'IA</button>
    <button type="button" class="btn" id="csv-export" style="min-height:42px" title="Exporte les articles affichés (filtres et recherche compris)">Exporter CSV</button>
  </form>
  <div class="layout">
    <aside class="fpanel lcol" aria-label="Filtres">
      <div class="fhead"><span class="t">Filtres</span><button type="button" class="breset" id="f-reset">Réinitialiser</button></div>
      <div class="fblock"><button type="button" class="ftog" aria-expanded="false"><span>Période</span><span class="farr">▶</span></button>
        <div class="fbody hidden" id="f-yr">
          <div class="ts-labels"><span id="ylo">1876</span><span id="yhi">1977</span></div>
          <div class="ts-track">
            <div class="ts-range" id="ts-range" style="left:0%;width:100%"></div>
            <input type="range" id="sl-lo" min="1876" max="1977" value="1876" step="1" aria-label="Année de début">
            <input type="range" id="sl-hi" min="1876" max="1977" value="1977" step="1" aria-label="Année de fin">
          </div>
        </div>
      </div>
      <div id="fblocks-meta"></div>
      <div class="fblock"><button type="button" class="ftog" aria-expanded="false"><span>Annotations</span><span class="farr">▶</span></button>
        <div class="fbody hidden" id="f-ann"></div>
      </div>
      <div id="fblocks-ent"></div>
    </aside>
    <div class="rcol content">
      <p class="ph" id="res-count" role="status" style="margin:0;font-size:13px"></p>
      <div class="tblw"><table id="t-corpus" class="sortable">
        <colgroup><col style="width:104px"><col style="width:16%"><col><col style="width:13%"><col style="width:15%"><col style="width:66px"><col style="width:66px"><col style="width:52px"></colgroup>
        <thead>
          <tr class="colf">
            <th data-label="date"><input type="search" data-col="0" placeholder="Date" aria-label="Filtrer par date"></th>
            <th data-label="critique"><input type="search" data-col="1" placeholder="Critique" aria-label="Filtrer par critique"></th>
            <th data-label="titre"><input type="search" data-col="2" placeholder="Titre" aria-label="Filtrer par titre"></th>
            <th data-label="périodique"><input type="search" data-col="3" placeholder="Périodique" aria-label="Filtrer par périodique"></th>
            <th data-label="annotations" data-desc><input type="search" data-col="4" placeholder="Annotations" aria-label="Filtrer par annotation"></th>
            <th data-desc class="occ-h pert-h" title="Pertinence (MiniSearch) : 5 barres = article le plus pertinent de la recherche ; valeur exacte au survol">Pert.</th>
            <th data-desc class="occ-h" title="Nombre d'occurrences des formes retrouvées par la recherche (variantes, débuts de mots, fautes tolérées)">Occ.</th>
            <th data-nosort><button type="button" class="btn star-btn" id="mc-addall" aria-pressed="false" title="Afficher seulement les articles de ma sélection" aria-label="Afficher seulement les articles de ma sélection" style="min-height:32px;padding:0 9px;font-weight:400">☆</button></th>
          </tr>
        </thead>
        <tbody id="rows-corpus"></tbody>
      </table></div>
      
    </div>
  </div>
</section>

<!-- CORPUS : LECTURE (accessible depuis la liste) -->
<section class="page" id="p-lecture" data-sec="corpus" data-crumb="Lecture">
  <div class="box row" style="gap:20px;margin-bottom:20px">
    <div style="flex:2 1 420px">
      <h1 id="l-title" style="margin:0 0 6px"></h1>
      <div id="l-meta"></div>
      <div style="font-size:14px;color:var(--txt2)" id="l-sub"></div>
    </div>
    <div style="flex:1 1 200px;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start;justify-content:flex-end">
      <button type="button" class="btn" id="l-tei">XML-TEI</button><button type="button" class="btn star-btn" id="l-star" aria-pressed="false">☆ Ajouter à ma sélection</button>
    </div>
  </div>
  <div class="layout">
    <div class="lcol">
    <aside class="side box" aria-label="Annotations">
      <label class="t-shrink"><input type="checkbox" id="t-shrink"> <span>Passages annotés seulement</span></label>
      <label style="display:flex;gap:8px;align-items:center;font-weight:700"><input type="checkbox" id="t-all" checked aria-describedby="t-all-h"> <span id="t-all-h">Annotations</span></label>
      <div style="display:flex;flex-direction:column;gap:6px;font-size:14px;padding-left:4px" id="toggles"></div>
      <p class="ph" id="ann-auto" style="margin:0" hidden><strong>AUTO</strong> : annotation automatique, non relue.</p>
    </aside>
    </div>
    <div class="rcol">
      <form class="art-search" id="l-search" role="search">
        <label for="l-q" class="sr">Rechercher dans l'article</label>
        <input id="l-q" type="search" placeholder="Rechercher un mot dans l'article…" autocomplete="off">
        <span class="ph" id="l-count" role="status"></span>
      </form>
      <article id="article">
        <div class="texte" id="texte"></div>
      </article>
    </div>
  </div>
</section>



<!-- VISUALISATIONS -->
<section class="page" id="p-visualisations" data-sec="viz" data-crumb="Visualisations">
  <div class="tabs" role="tablist" id="viz-tabs">
    <button role="tab" aria-selected="true" data-tab="s-chronologie">Chronologie</button>
    <button role="tab" aria-selected="false" data-tab="s-reseau">Réseau</button>
    <button role="tab" aria-selected="false" data-tab="s-clusters">Clusters</button>
    <button role="tab" aria-selected="false" data-tab="s-wc">Nuage</button>
    <button role="tab" aria-selected="false" data-tab="s-carte">Carte</button>
    <button role="tab" aria-selected="false" data-tab="s-ent">Entités</button>
    <button role="tab" aria-selected="false" data-tab="s-jug">Catégories</button>
  </div>
  <div class="tabp on" id="s-chronologie" role="tabpanel">
  <div class="net-filters"><div class="vctl">
      <div class="vrange"><span>Période</span><div class="vr-box"><div class="ts-labels"><span id="ch-ylo"></span><span id="ch-yhi"></span></div><div class="ts-track"><div class="ts-range"></div><input type="range" id="ch-y0" step="1" aria-label="Année de début"><input type="range" id="ch-y1" step="1" aria-label="Année de fin"></div></div></div>
      <label>Regrouper <select id="ch-pas" aria-label="Regroupement"><option value="m">par mois</option><option value="y">par année</option></select></label>
      <label class="nf-q">Centrer sur <input id="ch-q" type="search" list="ch-list" placeholder="un critique ou un périodique…" autocomplete="off"><datalist id="ch-list"></datalist></label>
      <button type="button" class="breset" id="ch-reset">Réinitialiser</button>
    </div><div class="vst"><span class="ph" id="ch-count" role="status"></span><span class="info"><button type="button" class="info-b" aria-label="À propos de cette visualisation" aria-expanded="false">ⓘ</button><span class="info-p" role="tooltip">Chaque carré est un article, placé dans son mois (ou son année quand la période est longue). Survoler un carré affiche l'article ; cliquer sur un carré l'ouvre.</span></span></div></div>
  <div class="cg-wrap"><div class="cg" id="tl-axis" role="img" aria-label="Nombre d'articles par période"></div><div class="cg-ax" id="tl-ticks"></div></div>
  </div>
  <div class="tabp" id="s-reseau" role="tabpanel">
    <div class="net-filters" id="net-filters"><div class="vctl">
      <div class="vrange"><span>Période</span><div class="vr-box"><div class="ts-labels"><span id="nf-ylo"></span><span id="nf-yhi"></span></div><div class="ts-track"><div class="ts-range"></div><input type="range" id="nf-y0" step="1" aria-label="Année de début"><input type="range" id="nf-y1" step="1" aria-label="Année de fin"></div></div></div>
      <label>Au moins <select id="nf-min" aria-label="Nombre minimal d'articles"><option value="1">1 article</option><option value="2" selected>2 articles</option><option value="3">3 articles</option><option value="5">5 articles</option></select></label>
      <label class="nf-chk"><input type="checkbox" id="nf-anon" checked> Masquer « Anonyme »</label>
      <label class="nf-q">Centrer sur <input id="nf-q" type="search" list="nf-list" placeholder="un critique ou un périodique…" autocomplete="off"><datalist id="nf-list"></datalist></label>
      <button type="button" class="breset" id="nf-reset">Réinitialiser</button>
    </div><div class="vst"><span class="net-legend"><span><i style="background:#1F4E79"></i><span data-lbl="author">Critique</span></span><span><i style="background:#B07800"></i><span data-lbl="venue">Périodique</span></span><span class="ph">Taille = nombre d'articles</span></span><span class="ph" id="nf-count" role="status"></span><span class="info"><button type="button" class="info-b" aria-label="À propos de cette visualisation" aria-expanded="false">ⓘ</button><span class="info-p" role="tooltip">Qui écrit dans quel <span data-lbl="venue.lc">périodique</span>. Glisser un nœud pour le déplacer ; survoler pour voir ses liens ; cliquer pour ouvrir son entrée d'index.</span></span></div></div>
    <div id="net"></div>
  </div>
  <div class="tabp" id="s-clusters" role="tabpanel">
    <div class="net-filters"><div class="vctl">
      <div class="vrange"><span>Période</span><div class="vr-box"><div class="ts-labels"><span id="cl-ylo"></span><span id="cl-yhi"></span></div><div class="ts-track"><div class="ts-range"></div><input type="range" id="cl-y0" step="1" aria-label="Année de début"><input type="range" id="cl-y1" step="1" aria-label="Année de fin"></div></div></div>
      <label>Nombre de clusters <input type="range" id="cl-k" min="2" max="8" value="3" style="vertical-align:middle;height:auto"> <strong id="cl-kv">3</strong></label>
      <label class="nf-chk"><input type="checkbox" id="cl-short" checked> Écarter les textes de moins de 50 mots</label>
    </div><div class="vst"><span class="ph" id="cl-info" role="status"></span><span class="info"><button type="button" class="info-b" aria-label="À propos de cette visualisation" aria-expanded="false">ⓘ</button><span class="info-p" role="tooltip">Regroupement automatique des articles selon leur vocabulaire : pondération TF-IDF, k-means (similarité cosinus) et projection en deux dimensions (ACP). Chaque couleur est un cluster ; deux points proches emploient des mots semblables. Survoler un point affiche l'article, cliquer l'ouvre.</span></span></div></div>
    <div class="cl-wrap"><div id="cl-plot" class="cl-plot"></div><div id="cl-groups" class="cl-groups" aria-label="Clusters"></div></div>
  </div>
  <div class="tabp" id="s-wc" role="tabpanel">
    <div class="net-filters"><div class="vctl">
      <div class="vrange"><span>Période</span><div class="vr-box"><div class="ts-labels"><span id="wc-ylo"></span><span id="wc-yhi"></span></div><div class="ts-track"><div class="ts-range"></div><input type="range" id="wc-y0" step="1" aria-label="Année de début"><input type="range" id="wc-y1" step="1" aria-label="Année de fin"></div></div></div>
      <label>Nombre de mots <input type="range" id="wc-n" min="10" max="150" step="10" value="30" style="vertical-align:middle;height:auto"> <strong id="wc-nv">30</strong></label>
      <label class="nf-chk"><input type="checkbox" id="wc-doc"> Compter une fois par article</label>
    </div><div class="vst"><span class="ph" id="wc-info" role="status"></span><span class="info"><button type="button" class="info-b" aria-label="À propos de cette visualisation" aria-expanded="false">ⓘ</button><span class="info-p" role="tooltip">Les mots les plus fréquents des articles de la période, hors mots grammaticaux et mots exclus propres au projet. La taille d'un mot est proportionnelle à sa fréquence ; cocher « une fois par article » compte le nombre d'articles où il apparaît. Cliquer sur un mot le cherche dans Exploration.</span></span></div></div>
    <div id="wc-plot" class="wc-plot"></div>
  </div>
  <div class="tabp" id="s-carte" role="tabpanel">
  <div class="net-filters"><div class="vctl">
      <div class="vrange"><span>Période</span><div class="vr-box"><div class="ts-labels"><span id="mp-ylo"></span><span id="mp-yhi"></span></div><div class="ts-track"><div class="ts-range"></div><input type="range" id="mp-y0" step="1" aria-label="Année de début"><input type="range" id="mp-y1" step="1" aria-label="Année de fin"></div></div></div>
      <label class="nf-q">Centrer sur <input id="mp-q" type="search" list="mp-list" placeholder="un périodique…" autocomplete="off"><datalist id="mp-list"></datalist></label>
    </div><div class="vst"><span class="info"><button type="button" class="info-b" aria-label="À propos de cette visualisation" aria-expanded="false">ⓘ</button><span class="info-p" role="tooltip">Chaque point est un lieu de publication ; sa taille dépend du nombre de documents parus à cet endroit. Le curseur limite la carte à une période, et « Centrer sur » ne garde que les lieux d'un périodique. Ces réglages agiront dès que les fichiers TEI contiendront des &lt;pubPlace&gt;.</span></span></div></div>
  <div id="map" class="map" role="region" aria-label="Carte des lieux de publication"></div>
  <p class="ph" id="map-note">Aucun lieu n'est encore encodé dans le corpus : les lieux de publication apparaîtront sur la carte quand les fichiers TEI contiendront un <code>&lt;pubPlace&gt;</code>.</p>
  </div>
  <div class="tabp" id="s-ent" role="tabpanel">
  <div class="net-filters"><div class="vctl">
      <div class="vrange"><span>Période</span><div class="vr-box"><div class="ts-labels"><span id="en-ylo"></span><span id="en-yhi"></span></div><div class="ts-track"><div class="ts-range"></div><input type="range" id="en-y0" step="1" aria-label="Année de début"><input type="range" id="en-y1" step="1" aria-label="Année de fin"></div></div></div>
      <label>Type <select id="en-type" aria-label="Type d'entité"><option value="pers">Personnes</option><option value="lieux">Lieux</option><option value="oeuvres">Œuvres</option></select></label>
      <label>Afficher <select id="en-n" aria-label="Nombre d'entités affichées"><option value="10">10 premières</option><option value="20" selected>20 premières</option><option value="50">50 premières</option></select></label>
      <label>Compter <select id="en-mode" aria-label="Mode de comptage"><option value="c">les citations</option><option value="d">les documents</option></select></label>
    </div><div class="vst"><span class="ph" id="en-count" role="status"></span><span class="info"><button type="button" class="info-b" aria-label="À propos de cette visualisation" aria-expanded="false">ⓘ</button><span class="info-p" role="tooltip">Les personnes, lieux ou œuvres les plus cités dans les documents de la période. « Les citations » compte chaque mention ; « les documents » compte les documents où l'entité apparaît au moins une fois. Cliquer sur un nom ouvre son entrée dans l'Index.</span></span></div></div>
  <div id="en-bars"></div>
  <p class="ph" id="en-note">Aucune entité n'est encore encodée dans le corpus : le classement se remplira quand les fichiers TEI contiendront des <code>&lt;persName&gt;</code>, <code>&lt;placeName&gt;</code> ou <code>&lt;title&gt;</code>.</p>
  </div>
  <div class="tabp" id="s-jug" role="tabpanel">
  <div class="net-filters"><div class="vctl">
      <div class="vrange"><span>Période</span><div class="vr-box"><div class="ts-labels"><span id="jg-ylo"></span><span id="jg-yhi"></span></div><div class="ts-track"><div class="ts-range"></div><input type="range" id="jg-y0" step="1" aria-label="Année de début"><input type="range" id="jg-y1" step="1" aria-label="Année de fin"></div></div></div>
      <details class="dd" id="jg-dd"><summary>Catégories <span id="jg-n"></span></summary><div class="dd-p"><input class="fsearch" id="jg-f" type="search" placeholder="Filtrer…" aria-label="Filtrer les catégories"><div id="jg-list"></div></div></details>
      <label>Afficher <select id="jg-mode" aria-label="Unité"><option value="n">en nombre</option><option value="p">en pourcentage</option></select></label>
    </div><div class="vst"><span class="ph" id="jg-count" role="status"></span><span class="info"><button type="button" class="info-b" aria-label="À propos de cette visualisation" aria-expanded="false">ⓘ</button><span class="info-p" role="tooltip">Évolution, année par année, du nombre de passages annotés dans chaque catégorie choisie. « En pourcentage » rapporte chaque catégorie à l'ensemble des passages annotés de l'année, pour comparer des années qui comptent plus ou moins d'articles. Par défaut, les cinq catégories les plus fréquentes sont cochées.</span></span></div></div>
  <div id="jg-plot" class="map" role="img" aria-label="Évolution des catégories par année"></div>
  <p class="ph" id="jg-note">Aucune annotation n'est encore encodée dans le corpus : le graphique se remplira quand les fichiers TEI contiendront des <code>&lt;seg ana&gt;</code>.</p>
  </div>
</section>


<!-- INDEX -->
<section class="page" id="p-index-personnes" data-sec="index" data-crumb="Index › Personnes">
  <nav class="tabs ixnav" aria-label="Index"><a href="#index-personnes">Personnes</a><a href="#index-lieux">Lieux</a><a href="#index-oeuvres">Œuvres</a><span class="ixsep" aria-hidden="true"></span><a href="#index-critiques" data-lbl="author.pl">Critiques</a><a href="#index-periodiques" data-lbl="venue.pl">Périodiques</a><a href="#index-pubplaces" data-lbl="place.pl">Lieux de publication</a></nav>
  <div class="net-filters"><div class="vctl"><div class="alpha" data-tbody="ix-pers"></div></div></div>
  <div class="tblw"><table class="sortable"><thead><tr><th>Personne</th><th>Document</th><th>Occurrence</th></tr></thead><tbody id="ix-pers"></tbody></table></div>
  <p class="ph ix-note">Index construit uniquement à partir des personnes balisées <code>&lt;persName&gt;</code> dans les textes TEI.</p>
</section>
<section class="page" id="p-index-lieux" data-sec="index" data-crumb="Index › Lieux">
  <nav class="tabs ixnav" aria-label="Index"><a href="#index-personnes">Personnes</a><a href="#index-lieux">Lieux</a><a href="#index-oeuvres">Œuvres</a><span class="ixsep" aria-hidden="true"></span><a href="#index-critiques" data-lbl="author.pl">Critiques</a><a href="#index-periodiques" data-lbl="venue.pl">Périodiques</a><a href="#index-pubplaces" data-lbl="place.pl">Lieux de publication</a></nav>
  <div class="net-filters"><div class="vctl"><div class="alpha" data-tbody="ix-lieux"></div></div></div>
  <div class="tblw"><table class="sortable"><thead><tr><th>Lieu</th><th>Document</th><th>Occurrence</th></tr></thead><tbody id="ix-lieux"></tbody></table></div>
  <p class="ph ix-note">Index construit uniquement à partir des lieux balisés <code>&lt;placeName&gt;</code> dans les textes TEI.</p>
</section>
<section class="page" id="p-index-oeuvres" data-sec="index" data-crumb="Index › Œuvres">
  <nav class="tabs ixnav" aria-label="Index"><a href="#index-personnes">Personnes</a><a href="#index-lieux">Lieux</a><a href="#index-oeuvres">Œuvres</a><span class="ixsep" aria-hidden="true"></span><a href="#index-critiques" data-lbl="author.pl">Critiques</a><a href="#index-periodiques" data-lbl="venue.pl">Périodiques</a><a href="#index-pubplaces" data-lbl="place.pl">Lieux de publication</a></nav>
  <div class="net-filters"><div class="vctl"><div class="alpha" data-tbody="ix-oeuvres"></div></div></div>
  <div class="tblw"><table class="sortable"><thead><tr><th>Œuvre</th><th>Document</th><th>Occurrence</th></tr></thead><tbody id="ix-oeuvres"></tbody></table></div>
  <p class="ph ix-note">Index construit uniquement à partir des œuvres balisées <code>&lt;title&gt;</code> dans les textes TEI.</p>
</section>
<section class="page" id="p-index-critiques" data-sec="index" data-crumb="Index › Critiques">
  <nav class="tabs ixnav" aria-label="Index"><a href="#index-personnes">Personnes</a><a href="#index-lieux">Lieux</a><a href="#index-oeuvres">Œuvres</a><span class="ixsep" aria-hidden="true"></span><a href="#index-critiques" data-lbl="author.pl">Critiques</a><a href="#index-periodiques" data-lbl="venue.pl">Périodiques</a><a href="#index-pubplaces" data-lbl="place.pl">Lieux de publication</a></nav>
  <div class="net-filters"><div class="vctl"><div class="alpha" data-tbody="ix-crit"></div></div></div>
  <div class="tblw"><table class="sortable"><thead><tr><th data-lbl="author">Critique</th><th>Document</th><th data-lbl="venue">Périodique</th></tr></thead><tbody id="ix-crit"></tbody></table></div>
  <p class="ph ix-note">Index construit à partir des auteurs des articles, renseignés <code>&lt;author&gt;</code> dans les notices TEI (à défaut, dans le <code>&lt;head&gt;</code>).</p>
</section>
<section class="page" id="p-index-periodiques" data-sec="index" data-crumb="Index › Périodiques">
  <nav class="tabs ixnav" aria-label="Index"><a href="#index-personnes">Personnes</a><a href="#index-lieux">Lieux</a><a href="#index-oeuvres">Œuvres</a><span class="ixsep" aria-hidden="true"></span><a href="#index-critiques" data-lbl="author.pl">Critiques</a><a href="#index-periodiques" data-lbl="venue.pl">Périodiques</a><a href="#index-pubplaces" data-lbl="place.pl">Lieux de publication</a></nav>
  <div class="net-filters"><div class="vctl"><div class="alpha" data-tbody="ix-per"></div></div></div>
  <div class="tblw"><table class="sortable"><thead><tr><th data-lbl="venue">Périodique</th><th>Document</th><th data-lbl="author">Critique</th></tr></thead><tbody id="ix-per"></tbody></table></div>
  <p class="ph ix-note">Index construit à partir des périodiques renseignés <code>&lt;title level="j"&gt;</code> dans les notices TEI (à défaut, dans le <code>&lt;head&gt;</code>).</p>
</section>
<section class="page" id="p-index-pubplaces" data-sec="index" data-crumb="Index › Lieux de publication">
  <nav class="tabs ixnav" aria-label="Index"><a href="#index-personnes">Personnes</a><a href="#index-lieux">Lieux</a><a href="#index-oeuvres">Œuvres</a><span class="ixsep" aria-hidden="true"></span><a href="#index-critiques" data-lbl="author.pl">Critiques</a><a href="#index-periodiques" data-lbl="venue.pl">Périodiques</a><a href="#index-pubplaces" data-lbl="place.pl">Lieux de publication</a></nav>
  <div class="net-filters"><div class="vctl"><div class="alpha" data-tbody="ix-pub"></div></div></div>
  <div class="tblw"><table class="sortable"><thead><tr><th data-lbl="place">Lieu de publication</th><th>Document</th><th data-lbl="venue">Périodique</th></tr></thead><tbody id="ix-pub"></tbody></table></div>
  <p class="ph ix-note">Index construit uniquement à partir des lieux de publication renseignés <code>&lt;pubPlace&gt;</code> dans les notices TEI.</p>
</section>

<!-- LE PROJET -->
<section class="page" id="p-apropos" data-sec="apropos" data-crumb="À propos">
  <div class="tabs" role="tablist" id="pr-tabs">
    <button role="tab" aria-selected="true" data-tab="s-presentation">Le projet</button>
    <button role="tab" aria-selected="false" data-tab="s-annotation">Guide d'utilisation</button>
  </div>
  <div class="tabp on" id="s-presentation" role="tabpanel">
  <div class="net-filters"><div class="vctl"></div></div>
  <div class="grid">
    <div class="box"><h3>Description</h3><p class="ph" id="pr-description"></p></div>
    <div class="box"><h3>Équipe</h3><p class="ph" id="pr-team"></p></div>
    <div class="box"><h3>Citer</h3><p class="ph" id="pr-cite"></p></div>
    <div class="box"><h3>Licence et contact</h3><p class="ph" id="pr-license"></p></div>
  </div>
  </div>
  <div class="tabp" id="s-annotation" role="tabpanel">
  <div class="net-filters"><div class="vctl"></div></div>
  <div class="grid guide">
    <div class="box"><h3>Chercher</h3><ul>
      <li>Dans <a href="#corpus">Exploration</a>, tapez un ou plusieurs mots, puis Entrée. Avec plusieurs mots, l'article doit les contenir tous.</li>
      <li>La recherche porte sur le titre et le texte. Elle retrouve aussi les variantes d'un mot et tolère les petites fautes, par exemple celles de l'OCR.</li>
      <li><strong>Pert.</strong> indique la pertinence, de une à cinq barres. <strong>Occ.</strong> donne le nombre d'occurrences dans le texte.</li>
    </ul></div>
    <div class="box"><h3>Filtrer et trier</h3><ul>
      <li>À gauche, les filtres se combinent entre eux : période, <span data-lbl="author.pl.lc">auteurs</span>, <span data-lbl="venue.pl.lc">publications</span>, annotations, personnes, lieux et œuvres cités.</li>
      <li>En haut du tableau, chaque champ filtre sa colonne et la flèche ↕ la trie.</li>
      <li>« Réinitialiser » efface la recherche et tous les filtres.</li>
    </ul></div>
    <div class="box"><h3>Sélectionner et exporter</h3><ul>
      <li>L'étoile ☆ d'une ligne ajoute l'article à votre sélection. Celle de l'en-tête n'affiche que cette sélection.</li>
      <li>La sélection est enregistrée dans votre navigateur : elle ne vous suit pas sur un autre appareil.</li>
      <li>« Exporter CSV » enregistre les articles affichés, avec leurs métadonnées et leur texte.</li>
    </ul></div>
    <div class="box"><h3>Lire un article</h3><ul>
      <li>Les passages annotés sont colorés par catégorie. Les cases à gauche affichent ou masquent chaque catégorie.</li>
      <li>« Passages annotés seulement » replie le reste du texte ; […] marque les coupes.</li>
      <li>La mention <strong>AUTO</strong> signale une annotation automatique, non relue.</li>
      <li>Le champ de recherche ne garde que les passages qui contiennent le mot. Le bouton « XML-TEI » télécharge le fichier source.</li>
    </ul></div>
    <div class="box"><h3>Visualiser</h3><ul>
      <li>Les <a href="#visualisations">Visualisations</a> ont toutes un curseur de période. Le ⓘ à droite explique chacune d'elles.</li>
      <li><strong>Chronologie</strong> et <strong>Clusters</strong> : un clic sur un carré ou un point ouvre l'article.</li>
      <li><strong>Réseau</strong> et <strong>Entités</strong> : un clic sur un nom ouvre son entrée dans l'index.</li>
      <li><strong>Nuage</strong> : un clic sur un mot le cherche dans Exploration.</li>
      <li><strong>Carte</strong> : les lieux de publication. <strong>Catégories</strong> : l'évolution des annotations ; survolez le graphique pour lire les valeurs d'une année.</li>
    </ul></div>
    <div class="box"><h3>Parcourir l'index</h3><ul>
      <li>L'<a href="#index-personnes">Index</a> liste les personnes, lieux et œuvres cités, puis les <span data-lbl="author.pl.lc">auteurs</span>, les <span data-lbl="venue.pl.lc">publications</span> et les <span data-lbl="place.pl.lc">lieux de publication</span>.</li>
      <li>Les lettres A–Z filtrent la liste. Un clic sur un nom affiche les articles correspondants dans Exploration.</li>
      <li>Un index ou une vue reste vide tant que l'information n'est pas encodée dans le corpus.</li>
    </ul></div>
  </div>
  </div>



</section>

</main>

<div class="overlay" id="overlay">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="ai-title">
    <div class="mhead">
      <div class="mtitle" id="ai-title">⬡ Interroger le corpus avec l'IA</div>
      <button type="button" class="mx" id="ai-close" aria-label="Fermer">✕</button>
    </div>
    <div class="mbody">
      <div class="ai-cfg">
        <label for="ai-prov">Fournisseur</label>
        <select id="ai-prov">
          <option value="anthropic">Claude (API Anthropic, payant)</option>
          <option value="mistral">Mistral (La Plateforme, payant)</option>
          <option value="openai">Serveur local compatible OpenAI (Ollama… : Qwen, Llama) — gratuit</option>
          <option value="custom">LLM personnalisé (avancé)</option>
        </select>
        <label for="ai-model-sel">Modèle</label>
        <select id="ai-model-sel"></select>
        <label for="ai-model" id="ai-model-lbl" style="display:none">Nom du modèle</label>
        <input id="ai-model" style="display:none" placeholder="nom exact du modèle">
        <label for="ai-url" id="ai-url-lbl">Point d'accès</label>
        <input id="ai-url" placeholder="http://localhost:11434/v1/chat/completions">
        <label for="ai-fmt" class="ai-adv">Format d'API</label>
        <select id="ai-fmt" class="ai-adv">
          <option value="openai">Compatible OpenAI (/v1/chat/completions)</option>
          <option value="anthropic">Anthropic Messages (/v1/messages)</option>
        </select>
        <label for="ai-hdr" class="ai-adv">En-têtes supplémentaires</label>
        <input id="ai-hdr" class="ai-adv" placeholder='JSON facultatif, ex. {"X-Org-Id":"…"}'>
        <label for="ai-key">Clé d'API</label>
        <input id="ai-key" type="password" autocomplete="off" placeholder="enregistrée uniquement dans ce navigateur">
        <label for="ai-len">Longueur de la réponse</label>
        <select id="ai-len">
          <option value="400" selected>Courte (≈ 300 mots max., la moins chère)</option>
          <option value="1000">Moyenne (≈ 750 mots max.)</option>
          <option value="2000">Longue (≈ 1 500 mots max.)</option>
        </select>
      </div>
      <label for="ai-q" class="sr">Question</label>
      <textarea class="mta" id="ai-q" placeholder="Ex. Quels arguments reviennent le plus souvent dans ces textes ?&#10;Ex. Quels documents défendent un avis opposé ?"></textarea>
      <div class="mactions">
        <button type="button" class="btn pri" id="msend">Envoyer ↵</button>
        <span class="mstatus" id="mstatus" role="status"></span>
      </div>
      <div class="mresponse" id="mresponse"></div>
    </div>
  </div>
</div>

<footer class="bottom"><div class="wrap botbar">
  <span id="credit" data-fr="Developed by Motasem Alrahabi (ObTIC, Sorbonne Université, 2026), with AI-assisted components." data-en="Developed by Motasem Alrahabi (ObTIC, Sorbonne Université, 2026), with AI-assisted components.">Developed by Motasem Alrahabi (ObTIC, Sorbonne Université, 2026), with AI-assisted components.</span>
</div></footer>

`;

// Démarrage : une fois la feuille de style chargée, pour ne pas afficher la page sans mise en forme
function start(){
document.body.innerHTML=PAGE;

function startApp(){
  // ===== Réglages du projet (project.json) : libellés des métadonnées, titre, présentation, couleurs =====
  var P=window.PROJET||{},PL=P.labels||{},DEFL={author:'Auteur',venue:'Publication',place:'Lieu de publication'};
  function plur(s){var w=s.split(' '),f=w[0];if(!/[sxz]$/i.test(f)){if(/(eu|au)$/i.test(f))f+='x';else if(/al$/i.test(f))f=f.slice(0,-2)+'aux';else f+='s'}w[0]=f;return w.join(' ')}
  function lb(k,pl,lc){var v=PL[k]||DEFL[k],t=Array.isArray(v)?(pl?(v[1]||plur(v[0])):v[0]):(pl?plur(v):v);return lc?t.toLowerCase():t}
  window.lb=lb;
  function $(id){return document.getElementById(id)}
  var DATA=window.CORPUS||[];
  // Catégories : lues dans le TEI (taxonomie et @ana), couleurs prises dans project.json, sinon dans une palette
  var TAXO=window.TAXO||{},CATN={};
  DATA.forEach(function(d){(d.annotations||[]).forEach(function(an){(an.ana||'').split(/\s+/).forEach(function(x){x=x.replace(/^#/,'');if(x)CATN[x]=(CATN[x]||0)+1})})});
  var CODES=[];Object.keys(TAXO).concat(Object.keys(P.colors||{}),Object.keys(CATN)).forEach(function(c){if(CODES.indexOf(c)<0)CODES.push(c)});
  function catLab(c){return TAXO[c]||(c.charAt(0).toUpperCase()+c.slice(1))}
  var PALL=['#C3E6B8','#F6C9C0','#D6E4F5','#F1E8BE','#E2D8F3','#F8D9B8','#CFE8E6','#EBD0DA'];
  function darken(h,f){var n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;function c(v){return Math.round(v*(1-f)).toString(16).padStart(2,'0')}return '#'+c(r)+c(g)+c(b)}
  var VALS=CODES.map(function(c){return [c,catLab(c)]}),COL={};
  CODES.forEach(function(c,i){var v=(P.colors||{})[c];COL[c]=/^#[0-9a-f]{6}$/i.test(v||'')?v:PALL[i%PALL.length]});
  (function(){var css=CODES.map(function(c){var k=c.replace(/[^\w-]/g,'');return '.a-'+k+'{background:'+COL[c]+'}.texte .seg sup.a-'+k+'{background:'+darken(COL[c],.12)+'}.hide-'+k+' .seg sup.a-'+k+'{display:none}'}).join('\n');var st=document.createElement('style');st.textContent=css;document.head.appendChild(st)})();
  // Titre, présentation et libellés affichés
  // Onglet « Le projet » : quatre blocs remplis par la clé project de project.json
  ['description','team','cite','license'].forEach(function(k){var e=document.getElementById('pr-'+k),v=(P.project||{})[k];if(e){e.textContent=v||'À compléter dans project.json.';e.classList.toggle('todo',!v)}});
  document.getElementById('home-title').textContent=P.title||'Ariane';document.getElementById('home-desc').textContent=P.description||'';
  document.querySelectorAll('[data-lbl]').forEach(function(e){var a=e.dataset.lbl.split('.');e.textContent=lb(a[0],a.indexOf('pl')>0,a.indexOf('lc')>0)});
  (function(){var i1=document.querySelector('#t-corpus .colf input[data-col="1"]'),i3=document.querySelector('#t-corpus .colf input[data-col="3"]');
    i1.placeholder=lb('author');i1.setAttribute('aria-label','Filtrer par '+lb('author',0,1));i1.parentNode.dataset.label=lb('author',0,1);
    i3.placeholder=lb('venue');i3.setAttribute('aria-label','Filtrer par '+lb('venue',0,1));i3.parentNode.dataset.label=lb('venue',0,1);
    ['ch-q','nf-q'].forEach(function(id){var x=document.getElementById(id);if(x)x.placeholder=lb('author')+' ou '+lb('venue',0,1)+'…'});
    var mq=document.getElementById('mp-q');if(mq)mq.placeholder=lb('venue')+'…';
    [['p-index-critiques','author'],['p-index-periodiques','venue'],['p-index-pubplaces','place']].forEach(function(x){var e=document.getElementById(x[0]);if(e)e.dataset.crumb='Index › '+lb(x[1],1)});
    [['k-crit-l','author'],['k-per-l','venue'],['k-pub-l','place']].forEach(function(x){var e=document.getElementById(x[0]);if(e)e.textContent=lb(x[1],1)});
  })();
  // « Centrer sur » : « Critique : X » / « Périodique : X »
  function focusParse(v){var A=lb('author')+' : ',V=lb('venue')+' : ';if(v.indexOf(A)===0)return {k:'author',t:'c',v:v.slice(A.length)};if(v.indexOf(V)===0)return {k:'journal',t:'j',v:v.slice(V.length)};return null}
  var MOISN=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
  function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function ndate(iso){var m=/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(iso||'');if(!m)return iso||'';return (m[3]?m[3]+'/':'')+(m[2]?m[2]+'/':'')+m[1]}
  function fdate(iso){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso||'');return m?(+m[3])+' '+MOISN[+m[2]-1]+' '+m[1]:(iso||'—')}
  function year(d){return +(d.date||'0').slice(0,4)}
  function fold(t){return (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'")}
  function uniq(key){var c={};DATA.forEach(function(d){var v=d[key]||'Non renseigné';c[v]=(c[v]||0)+1});return Object.keys(c).sort(function(a,b){return c[b]-c[a]||a.localeCompare(b,'fr')}).map(function(k){return [k,c[k]]})}
  // Histogramme réel (1876–1977)
  // Années réellement présentes dans le corpus (triées)
  var YEARS=(function(){var c={};DATA.forEach(function(d){var y=year(d);if(y)c[y]=(c[y]||0)+1});return Object.keys(c).map(Number).sort(function(a,b){return a-b}).map(function(y){return [y,c[y]]})})();
  // Curseur de période à deux poignées (même composant que le panneau de filtres d'Exploration)
  function rangeInit(p){var lo=$(p+'-y0'),hi=$(p+'-y1'),y0=YEARS.length?YEARS[0][0]:0,y1=YEARS.length?YEARS[YEARS.length-1][0]:0;if(y0===y1)y1=y0+1;
    [lo,hi].forEach(function(r){r.min=y0;r.max=y1});lo.value=y0;hi.value=y1;
    function paint(){var a=+lo.value,b=+hi.value;if(a>b){var t=a;a=b;b=t}var span=(y1-y0)||1,bar=lo.parentNode.querySelector('.ts-range');$(p+'-ylo').textContent=a;$(p+'-yhi').textContent=b;bar.style.left=((a-y0)/span*100)+'%';bar.style.width=((b-a)/span*100)+'%'}
    lo.addEventListener('input',paint);hi.addEventListener('input',paint);paint();
    return {paint:paint,reset:function(){lo.value=y0;hi.value=y1;paint()}};
  }

  // Filtres (mise en forme reprise de Risala)
  function fblock(title,items,open,search){
    var shown=items.slice(0,7), rest=items.length-7;
    return '<div class="fblock"><button type="button" class="ftog" aria-expanded="'+(open?'true':'false')+'"><span>'+title+'</span><span class="farr'+(open?' open':'')+'">▶</span></button>'+
      '<div class="fbody'+(open?'':' hidden')+'">'+(search?'<input class="fsearch" type="search" placeholder="Filtrer…" aria-label="Filtrer '+title+'">':'')+
      shown.map(function(it){return '<label class="fi"><input type="checkbox"><span class="fn">'+it[0]+'</span><span class="fc">['+it[1]+']</span></label>'}).join('')+
      (rest>0?'<button type="button" class="fmore">+ '+rest+' de plus</button>':'')+'</div></div>';
  }
  function fblockD(title,key,items,search){
    var html='<div class="fblock"><button type="button" class="ftog" aria-expanded="false"><span>'+title+'</span><span class="farr">▶</span></button><div class="fbody hidden">';
    if(!items.length)html+='<span class="ph" style="font-size:13px">Pas encore encodé dans le TEI.</span>';
    else{if(search)html+='<input class="fsearch" type="search" placeholder="Filtrer…" aria-label="Filtrer '+title+'">';
      html+=items.map(function(it){return '<label class="fi"><input type="checkbox" data-k="'+key+'" value="'+esc(it[0])+'"><span class="fn">'+esc(it[0])+'</span><span class="fc">['+it[1]+']</span></label>'}).join('')}
    return html+'</div></div>';
  }
  $('fblocks-meta').innerHTML=fblockD(lb('author'),'author',uniq('author'),true)+fblockD(lb('venue'),'journal',uniq('journal'),true)+fblockD(lb('place'),'place',DATA.some(function(d){return d.place})?uniq('place'):[],true);
  // Annotations par article : nombre de passages de chaque catégorie ; ANND : nombre d'articles par catégorie
  var ANND={};
  function annCounts(d){if(!d._an){var m={};(d.annotations||[]).forEach(function(an){(an.ana||'').split(/\s+/).forEach(function(x){x=x.replace(/^#/,'');if(x)m[x]=(m[x]||0)+1})});d._an=m}return d._an}
  DATA.forEach(function(d){Object.keys(annCounts(d)).forEach(function(c){ANND[c]=(ANND[c]||0)+1})});
  // Cellule « Annotations » : une pastille par catégorie, avec le nombre de passages ; le nom s'affiche au survol
  function annCell(d){
    var m=annCounts(d),L=VALS.filter(function(v){return m[v[0]]}),n=0;L.forEach(function(v){n+=m[v[0]]});
    var A=d.annotations||[],na=A.filter(function(x){return x.auto}).length,au=na>0,t=L.map(function(v){return v[1]+' : '+m[v[0]]}).join(', ')+(au?(na<A.length?' (en partie automatiques, non relues)':' (automatiques, non relues)'):'');
    return '<td data-sort="'+('00000'+n).slice(-6)+'" data-search="'+esc(L.map(function(v){return v[1]}).join(' '))+'" title="'+esc(t)+'">'+L.map(function(v){return '<span class="chip ann-n'+(au?' auto':'')+' a-'+v[0]+'" aria-label="'+esc(v[1]+' : '+m[v[0]])+'">'+m[v[0]]+'</span>'}).join(' ')+'</td>';
  }
  $('f-ann').innerHTML=VALS.map(function(c){return '<label class="fi"><input type="checkbox" data-k="ann" value="'+c[0]+'"><span class="fn"><span class="chip a-'+c[0]+'">'+c[1]+'</span></span><span class="fc">['+(ANND[c[0]]||0)+']</span></label>'}).join('');
  function agg(field){var m={};DATA.forEach(function(d){(d[field]||[]).forEach(function(p){var e=m[p.key]=m[p.key]||{key:p.key,label:p.label,arts:0,occ:0};e.arts++;e.occ+=p.count})});return Object.keys(m).map(function(k){return m[k]}).sort(function(a,b){return fold(a.label).localeCompare(fold(b.label),'fr')})}
  var ENT={pers:agg('persons'),lieux:agg('places'),oeuvres:agg('works')};
  var ENTF={pers:'persons',lieux:'places',oeuvres:'works'};
  function fblockE(title,k){var L=ENT[k],html='<div class="fblock"><button type="button" class="ftog" aria-expanded="false"><span>'+title+'</span><span class="farr">▶</span></button><div class="fbody hidden">';
    if(!L.length)html+='<span class="ph" style="font-size:13px">Pas encore encodé dans le TEI.</span>';
    else html+='<input class="fsearch" type="search" placeholder="Filtrer…" aria-label="Filtrer '+title+'">'+L.map(function(p){return '<label class="fi"><input type="checkbox" data-k="'+k+'" value="'+esc(p.key)+'"><span class="fn">'+esc(p.label)+'</span><span class="fc">['+p.arts+']</span></label>'}).join('');
    return html+'</div></div>'}
  $('fblocks-ent').innerHTML=fblockE('Personnes citées','pers')+fblockE('Lieux cités','lieux')+fblockE('Œuvres citées','oeuvres');
  document.querySelectorAll('.fpanel').forEach(function(panel){
    panel.addEventListener('click',function(e){
      var b=e.target.closest('.ftog'); if(!b)return;
      var body=b.nextElementSibling, open=body.classList.contains('hidden');
      body.classList.toggle('hidden',!open); b.querySelector('.farr').classList.toggle('open',open); b.setAttribute('aria-expanded',open);
    });
    panel.addEventListener('input',function(e){
      if(!e.target.classList.contains('fsearch'))return;
      var q=e.target.value.toLowerCase();
      e.target.parentNode.querySelectorAll('.fi').forEach(function(r){r.style.display=r.textContent.toLowerCase().indexOf(q)>-1?'':'none'});
    });
  });
  // Curseur de période (double poignée)
  var lo=$('sl-lo'), hi=$('sl-hi');
  if(YEARS.length){var y0=YEARS[0][0],y1=YEARS[YEARS.length-1][0];if(y0===y1)y1=y0+1;[lo,hi].forEach(function(r){r.min=y0;r.max=y1});lo.value=y0;hi.value=y1;$('ylo').textContent=y0;$('yhi').textContent=y1}
  function onSlide(){
    var a=+lo.value,b=+hi.value; if(a>b){var t=a;a=b;b=t}
    var min=+lo.min,max=+lo.max,span=max-min;
    $('ylo').textContent=a;$('yhi').textContent=b;
    $('ts-range').style.left=((a-min)/span*100)+'%';$('ts-range').style.width=((b-a)/span*100)+'%';
    if(window.applyFilters)applyFilters();
  }
  lo.addEventListener('input',onSlide);hi.addEventListener('input',onSlide);
  $('f-reset').addEventListener('click',function(){
    lo.value=lo.min;hi.value=hi.max;onSlide();
    document.querySelectorAll('.fpanel input[type=checkbox]').forEach(function(c){c.checked=false});
    document.querySelectorAll('.fpanel .fsearch').forEach(function(i){i.value='';i.dispatchEvent(new Event('input',{bubbles:true}))});
    $('mots').value='';document.querySelectorAll('#t-corpus .colf input').forEach(function(i){i.value=''});applyFilters();
    var tc=$('t-corpus');if(tc){tc.querySelectorAll('th[aria-sort]').forEach(function(o){o.setAttribute('aria-sort','none');var ar=o.querySelector('.arr');if(ar)ar.textContent='↕'});var tb=tc.tBodies[0];DATA.forEach(function(d){var r=document.getElementById('row-'+d.id);if(r)tb.appendChild(r)})}
  });

  // ===== Mon corpus (enregistré dans ce navigateur, comme dans Risala) =====
  var MC_KEY='ariane:'+location.pathname.replace(/[^\/]*$/,'')+':selection',MC={active:'Mon corpus',sets:{'Mon corpus':[]},restrict:false};
  try{var raw=localStorage.getItem(MC_KEY);if(raw){var v=JSON.parse(raw);if(v&&v.sets&&Object.keys(v.sets).length)MC=v}}catch(e){}
  if(!MC.sets[MC.active])MC.active=Object.keys(MC.sets)[0];
  function mcSave(){try{localStorage.setItem(MC_KEY,JSON.stringify(MC))}catch(e){}mcPaint()}
  function mcHas(id){return MC.sets[MC.active].indexOf(id)>-1}
  function mcToggle(id){var a=MC.sets[MC.active],i=a.indexOf(id);if(i>-1)a.splice(i,1);else a.push(id);mcSave()}
  function visIds(){return [].filter.call(document.querySelectorAll('#t-corpus tr.art'),function(tr){return tr.style.display!=='none'}).map(function(tr){return tr.id.slice(4)})}
  function paintAll(){var b=$('mc-addall');if(!b)return;var on=!!MC.restrict;b.textContent=on?'★':'☆';b.setAttribute('aria-pressed',on);var t=on?'Afficher tout le corpus':'Afficher seulement les articles de ma sélection ('+MC.sets[MC.active].length+')';b.title=t;b.setAttribute('aria-label',t);var x=$('csv-export'),nv=visIds().length;if(x){var q=nv>1?'les '+nv+' articles':nv?'l’article':'aucun article';x.title='Exporte '+q+(on?' de votre sélection':nv>1?' affichés':' affiché')}}
  window.paintAll=paintAll;
  function mcPaint(){
    document.querySelectorAll('.star').forEach(function(b){var on=mcHas(b.dataset.id);b.textContent=on?'★':'☆';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Retirer de ma sélection':'Ajouter à ma sélection')});
    paintAll();
    if(window.CUR_ID){var on=mcHas(CUR_ID);$('l-star').textContent=on?'★ Ajouté à ma sélection':'☆ Ajouter à ma sélection';$('l-star').setAttribute('aria-pressed',on)}
    if(window.applyFilters&&$('rows-corpus').children.length)applyFilters();
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('.star');if(b){mcToggle(b.dataset.id);return}
  });
  $('l-star').addEventListener('click',function(){if(window.CUR_ID)mcToggle(CUR_ID)});
  $('mc-addall').addEventListener('click',function(){MC.restrict=!MC.restrict;mcSave()});

  // Export CSV des articles affichés (UTF-8 avec BOM, lisible par Excel, comme dans Risala)
  $('csv-export').addEventListener('click',function(){
    var q=$('mots').value.trim(),fq=fold(q);
    var vis=DATA.filter(function(d){var tr=document.getElementById('row-'+d.id);return tr&&tr.style.display!=='none'});
    function c(v){v=String(v==null?'':v);return /[",\n;]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
    var h=['id','date','auteur','titre','periodique','lieu','page','source'].concat(q?['occurrences « '+q+' »']:[]).concat(['annotations','texte']);
    var rows=vis.map(function(d){return [d.id,d.date,d.author,d.title,d.journal,d.place,d.page,d.source].concat(q?[occ(d,q)]:[]).concat([(d.annotations||[]).map(function(a){return a.ana}).join(' ; '),d.text]).map(c).join(',')});
    var blob=new Blob(['﻿'+[h.map(c).join(',')].concat(rows).join('\r\n')],{type:'text/csv;charset=utf-8'});
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=MC.restrict?'export_selection.csv':'export_corpus.csv';document.body.appendChild(a);a.click();a.remove();
    $('res-count').textContent=vis.length+' article'+(vis.length>1?'s':'')+' exporté'+(vis.length>1?'s':'')+' en CSV';
  });

  // Recherche MiniSearch : titre (poids 3) et texte, préfixe, tolérance 0,2, stemmer français Snowball
  var MSI=null,msProc=null,msCache={q:null,r:null},lastQ='',TOKRE=/[\n\r\p{Z}\p{P}]+/u;
  function msBuild(){
    if(MSI||!window.MiniSearch||!window.snowballFactory)return false;
    var stem=snowballFactory.newStemmer('french');
    function proc(t){var w=fold(t);return w?stem.stem(w):null}
    msProc=proc;
    MSI=new MiniSearch({fields:['title','text'],storeFields:[],idField:'id',processTerm:proc,searchOptions:{boost:{title:3},prefix:true,fuzzy:0.2,combineWith:'AND'}});
    MSI.addAll(DATA.map(function(d){return {id:d.id,title:d.title||'',text:d.text||''}}));
    msCache={q:null,r:null};lastQ=null;applyFilters();return true;
  }
  // Renvoie {score:{id:score}, max} pour la requête, ou null (recherche exacte de secours tant que l'index n'est pas prêt)
  function msSearch(q){
    if(!MSI||!q)return null;if(msCache.q===q)return msCache.r;
    var score={},terms={},max=0;MSI.search(q).forEach(function(r){score[r.id]=r.score;terms[r.id]=tset(r.terms);if(r.score>max)max=r.score});
    msCache={q:q,r:{score:score,terms:terms,max:max||1}};return msCache.r;
  }
  // Formes retrouvées par MiniSearch (variantes, préfixes, fautes tolérées) : comptées et surlignées selon la même règle
  function tset(a){var o={};(a||[]).forEach(function(t){o[t]=1});return o}
  function stemsOf(d){if(!d._st)d._st=(d.text||'').split(TOKRE).map(function(w){return w?msProc(w):null});return d._st}
  function occ(d,q){if(!q)return 0;var R=msSearch(q);if(!R)return countQ(d,fold(q));var t=R.terms[d.id];if(!t)return 0;var n=0;stemsOf(d).forEach(function(x){if(x&&t[x])n++});return n}
  function docTerms(q,id){if(!MSI||!q)return null;var r=MSI.search(q,{filter:function(x){return x.id===id}})[0];return tset(r&&r.terms)}
  function hasTerm(el,T){return el.textContent.split(TOKRE).some(function(w){return w&&T[msProc(w)]})}
  function hlTerms(el,T){
    var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],n;while((n=w.nextNode()))nodes.push(n);
    var SEP=/([\n\r\p{Z}\p{P}]+)/u;
    nodes.forEach(function(t){
      var parts=t.nodeValue.split(SEP);if(!parts.some(function(x,i){return i%2===0&&x&&T[msProc(x)]}))return;
      var frag=document.createDocumentFragment();
      parts.forEach(function(x,i){if(!x)return;if(i%2===0&&T[msProc(x)]){var m=document.createElement('mark');m.textContent=x;frag.appendChild(m)}else frag.appendChild(document.createTextNode(x))});
      t.parentNode.replaceChild(frag,t);
    });
  }
  // Classe le tableau par pertinence décroissante (ou revient à l'ordre chronologique quand la recherche est vidée)
  function sortPert(on){
    var t=$('t-corpus'),th=t.querySelector('th.pert-h');if(!th)return;
    if(!on&&th.getAttribute('aria-sort')==='none')return;
    t.querySelectorAll('th[aria-sort]').forEach(function(o){o.setAttribute('aria-sort','none');var ar=o.querySelector('.arr');if(ar)ar.textContent='↕'});
    var tb=t.tBodies[0],rows=DATA.map(function(d){return $('row-'+d.id)}).filter(Boolean);
    if(on){th.setAttribute('aria-sort','descending');var ar=th.querySelector('.arr');if(ar)ar.textContent='▼';
      rows.sort(function(a,b){var x=a.querySelector('td.pert').dataset.sort,y=b.querySelector('td.pert').dataset.sort;return x<y?1:x>y?-1:0})}
    rows.forEach(function(r){tb.appendChild(r)});
  }
  // Tableau des articles (données du corpus)
  function countQ(d,q){if(!q)return 0;var t=fold(d.text),n=0,i=0;while((i=t.indexOf(q,i))>-1){n++;i+=q.length}return n}
  function inMeta(d,q){return fold([d.author,d.title,d.journal,d.place].join(' ')).indexOf(q)>-1}
  // Critères actifs (période, filtres, colonnes) ; la requête est passée à part
  function criteria(){
    var y0=Math.min(+lo.value,+hi.value),y1=Math.max(+lo.value,+hi.value),sel={};
    document.querySelectorAll('.fpanel input[data-k]:checked').forEach(function(c){(sel[c.dataset.k]=sel[c.dataset.k]||[]).push(c.value)});
    var colv=[].map.call(document.querySelectorAll('#t-corpus .colf input'),function(i){return [+i.dataset.col,fold(i.value.trim())]}).filter(function(v){return v[1]});
    return {y0:y0,y1:y1,sel:sel,colv:colv,R:msSearch($('mots').value.trim())};
  }
  function rowOk(d,q,n,C){
    var tr=document.getElementById('row-'+d.id),yy=year(d),ok=yy?(yy>=C.y0&&yy<=C.y1):(C.y0<=+lo.min&&C.y1>=+hi.max),sel=C.sel;
    if(q){var hit=C.R?C.R.score[d.id]!=null:n>0;if(!hit&&!inMeta(d,q))ok=false}
    ['author','journal','place'].forEach(function(k){if(sel[k]&&sel[k].indexOf(d[k]||'Non renseigné')<0)ok=false});
    ['pers','lieux','oeuvres'].forEach(function(k){if(sel[k]&&!(d[ENTF[k]]||[]).some(function(p){return sel[k].indexOf(p.key)>-1}))ok=false});
    if(sel.ann&&!sel.ann.some(function(c){return annCounts(d)[c]}))ok=false;
    if(MC.restrict&&MC.sets[MC.active].indexOf(d.id)<0)ok=false;
    if(ok&&tr)ok=C.colv.every(function(v){var c=tr.cells[v[0]];return fold(c.dataset.search||c.textContent).indexOf(v[1])>-1});
    return ok;
  }
  // Compteur en temps réel dans le champ : articles et occurrences pour le mot en cours de saisie
  function liveCount(){
    var raw=$('mots').value.trim(),q=fold(raw),h=$('mots-hint');
    if(!q){h.textContent='';fitHint();return}
    var C=criteria(),na=0,no=0;
    DATA.forEach(function(d){var n=occ(d,raw);if(rowOk(d,q,n,C)){na++;no+=n}});
    h.textContent=na?na+' article'+(na>1?'s':'')+(no?' · '+no+' occ.':''):'aucun résultat';
    fitHint();
  }
  function fitHint(){var h=$('mots-hint');$('mots').style.paddingRight=(h.textContent?h.offsetWidth+24:10)+'px'}
  window.applyFilters=function(){
    var q=fold($('mots').value.trim()),C=criteria();
    var shown=0;
    DATA.forEach(function(d){
      var tr=document.getElementById('row-'+d.id),n=occ(d,$('mots').value.trim()),ok=rowOk(d,q,n,C);
      tr.style.display=ok?'':'none';if(ok)shown++;
      var pc=tr.querySelector('td.pert'),sc=q&&C.R?C.R.score[d.id]:null,rel=sc!=null?Math.max(1,Math.round(sc/C.R.max*100)):0;pc.dataset.sort=('0000000000'+(sc!=null?Math.round(sc*1000):0)).slice(-10);var nb=Math.max(1,Math.ceil(rel/20));pc.innerHTML=sc!=null?'<span class="pg" role="img" aria-label="Pertinence : '+rel+' sur 100">'+[1,2,3,4,5].map(function(k){return '<i'+(k<=nb?' class="on"':'')+'></i>'}).join('')+'</span>':'';pc.title=sc!=null?'Pertinence : '+rel+' / 100 (100 = article le plus pertinent de la recherche)':'';
      var oc=tr.querySelector('td.occ:not(.pert)');oc.dataset.sort=('00000'+(q?n:0)).slice(-6);oc.textContent=q?String(n):'';
      tr.querySelector('a.tl').href='#lecture-'+d.id+(q?'~'+encodeURIComponent($('mots').value.trim()):'');
    });
    // Filtre « ma sélection » actif sans article étoilé : message à la place du tableau vide
    var em=$('mc-empty');if(!em){em=document.createElement('tr');em.id='mc-empty';em.innerHTML='<td colspan="8" class="ph" style="font-size:14px;white-space:normal">Aucun article étoilé. Cliquez sur ☆ dans une ligne pour l’ajouter à votre sélection.</td>';$('rows-corpus').appendChild(em)}
    em.style.display=MC.restrict&&!MC.sets[MC.active].length?'':'none';
    if(window.paintAll)paintAll();
    liveCount();
    var rq=$('mots').value.trim();if(rq!==lastQ){lastQ=rq;sortPert(!!(rq&&C.R))}
    var nd=DATA.filter(function(d){return !year(d)}).length;
    $('res-count').textContent=(MC.restrict?shown+' article'+(shown>1?'s':'')+' dans votre sélection ('+MC.sets[MC.active].length+' au total)':shown+' article'+(shown>1?'s':'')+' sur '+DATA.length)+(nd?' — '+nd+' sans date lisible (masqué'+(nd>1?'s':'')+' dès que la période est restreinte)':'');
  };
  $('rows-corpus').innerHTML=DATA.map(function(d){
    return '<tr class="art" id="row-'+esc(d.id)+'"><td data-sort="'+esc(d.date)+'" title="'+esc(fdate(d.date))+'">'+ndate(d.date)+'</td><td><a href="#index-critiques" class="ix-jump" data-tb="ix-crit" data-v="'+esc(d.author||'')+'" title="Voir dans l’index : '+esc(lb('author',1,1))+'">'+esc(d.author||'—')+'</a></td><td><div class="tcell"><a class="tl" href="#lecture-'+esc(d.id)+'" title="'+esc(d.title||'[Sans titre]')+'">'+esc(d.title||'[Sans titre]')+'</a></div></td><td><a href="#index-periodiques" class="ix-jump" data-tb="ix-per" data-v="'+esc(d.journal||'')+'" title="Voir dans l’index : '+esc(lb('venue',1,1))+'">'+esc(d.journal||'—')+'</a></td>'+annCell(d)+'<td class="occ pert" data-sort="0"></td><td class="occ" data-sort="0"></td><td class="cst"><button type="button" class="btn star" data-id="'+esc(d.id)+'" aria-pressed="false" aria-label="Ajouter à ma sélection" style="min-height:32px;padding:0 9px">☆</button></td></tr>';
  }).join('');
  document.querySelectorAll('#t-corpus .colf input').forEach(function(i){i.addEventListener('input',applyFilters)});
  document.querySelector('.fpanel').addEventListener('change',function(e){if(e.target.dataset.k)applyFilters()});
  $('f-search').addEventListener('submit',function(e){e.preventDefault();applyFilters()});
  $('mots').addEventListener('search',applyFilters);
  var lcT;$('mots').addEventListener('input',function(){clearTimeout(lcT);lcT=setTimeout(liveCount,120)});
  applyFilters();
  mcPaint();
  if(!msBuild())window.addEventListener('load',function(){if(!msBuild())console.warn('MiniSearch ou Snowball non chargé : recherche exacte utilisée.')});


  // Index : barre A–Z et tri des colonnes
  // Index construits à partir des données
  function sortKey(t){return fold(t).replace(/^(le|la|les|l')\s*/,'').trim()}
  function ixRows(id,rows,cols,empty){
    var tb=$(id);
    tb.innerHTML=rows.length?rows.map(function(r){return '<tr data-k="'+esc(sortKey(r[0]))+'">'+cols(r)+'</tr>'}).join(''):'<tr class="ix-empty"><td colspan="9" class="ph" style="font-size:14px">'+empty+'</td></tr>';
  }
  function group(key){var m={};DATA.forEach(function(d){var k=d[key]||'';if(!k)return;(m[k]=m[k]||[]).push(d)});return Object.keys(m).sort(function(a,b){return sortKey(a).localeCompare(sortKey(b),'fr')}).map(function(k){return [k,m[k]]})}
  function uniqList(arr,key){var o=[];arr.forEach(function(d){if(d[key]&&o.indexOf(d[key])<0)o.push(d[key])});return o}
  [['ix-pers','pers','Aucune personne balisée <code>&lt;persName&gt;</code> dans le corpus pour l\'instant.'],
   ['ix-lieux','lieux','Aucun lieu balisé <code>&lt;placeName&gt;</code> dans le corpus pour l\'instant.'],
   ['ix-oeuvres','oeuvres','Aucune œuvre balisée <code>&lt;title&gt;</code> dans le corpus pour l\'instant.']].forEach(function(x){
    ixRows(x[0],ENT[x[1]].map(function(p){return [p.label,p]}),function(r){return '<td><a href="#corpus" class="ix-ent" data-k="'+x[1]+'" data-key="'+esc(r[1].key)+'">'+esc(r[1].label)+'</a></td><td>'+r[1].arts+'</td><td>'+r[1].occ+'</td>'},x[2]);
  });
  ixRows('ix-crit',group('author'),function(r){return '<td><a href="#corpus" class="ix-go" data-col="1" data-v="'+esc(r[0])+'">'+esc(r[0])+'</a></td><td>'+r[1].length+'</td><td>'+uniqList(r[1],'journal').map(function(j){return '<em>'+esc(j)+'</em>'}).join(', ')+'</td>'},'Aucun '+lb('author',0,1)+' renseigné <code>&lt;author&gt;</code> dans le corpus pour l\'instant.');
  ixRows('ix-per',group('journal'),function(r){return '<td><a href="#corpus" class="ix-go" data-col="3" data-v="'+esc(r[0])+'"><em>'+esc(r[0])+'</em></a></td><td>'+r[1].length+'</td><td>'+esc(uniqList(r[1],'author').join(', '))+'</td>'},'Aucun '+lb('venue',0,1)+' renseigné <code>&lt;title level="j"&gt;</code> dans le corpus pour l\'instant.');
  ixRows('ix-pub',group('place'),function(r){return '<td><a href="#corpus" class="ix-place" data-v="'+esc(r[0])+'">'+esc(r[0])+'</a></td><td>'+r[1].length+'</td><td>'+uniqList(r[1],'journal').map(function(j){return '<em>'+esc(j)+'</em>'}).join(', ')+'</td>'},'Aucun '+lb('place',0,1)+' renseigné <code>&lt;pubPlace&gt;</code> dans le corpus pour l\'instant.');
  document.addEventListener('click',function(e){var a=e.target.closest('.ix-place');if(!a)return;
    document.querySelectorAll('.fpanel input[data-k=place]').forEach(function(c){c.checked=c.value===a.dataset.v});applyFilters()});
  document.addEventListener('click',function(e){var a=e.target.closest('.ix-ent');if(!a)return;
    document.querySelectorAll('.fpanel input[data-k=pers],.fpanel input[data-k=lieux],.fpanel input[data-k=oeuvres]').forEach(function(c){c.checked=c.dataset.k===a.dataset.k&&c.value===a.dataset.key});applyFilters()});
  document.addEventListener('click',function(e){var a=e.target.closest('.ix-jump');if(!a)return;
    setTimeout(function(){
      var tb=$(a.dataset.tb);if(!tb)return;var bar=document.querySelector('.alpha[data-tbody="'+a.dataset.tb+'"] .az[data-l=""]');if(bar)bar.click();
      var row=[].find.call(tb.rows,function(r){return r.cells[0]&&r.cells[0].textContent.trim()===a.dataset.v});
      tb.querySelectorAll('tr.hl').forEach(function(r){r.classList.remove('hl')});
      if(row){row.classList.add('hl');row.scrollIntoView({block:'center'});var l=row.querySelector('a');if(l)l.focus({preventScroll:true})}
    },60);
  });
  document.addEventListener('click',function(e){var a=e.target.closest('.ix-go');if(!a)return;
    document.querySelectorAll('#t-corpus .colf input').forEach(function(i){i.value=''});
    document.querySelectorAll('.fpanel input[data-k]:checked').forEach(function(c){c.checked=false});
    document.querySelector('#t-corpus .colf input[data-col="'+a.dataset.col+'"]').value=a.dataset.v;applyFilters()});
  // Chronologie du corpus : un carré par article, regroupés par mois ou par année ; période et « Centrer sur » réglables
  (function(){
    var MC3=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
    var all=DATA.filter(function(d){return /^\d{4}-\d{2}/.test(d.date)}).sort(function(a,b){return a.date<b.date?-1:1});
    var ax=$('tl-axis'),ticks=$('tl-ticks');
    if(!all.length){ax.parentNode.outerHTML='<div class="empty">Aucun article daté dans le corpus.</div>';return}
    var rg=rangeInit('ch');
    var names={};all.forEach(function(d){if(d.author)names[lb('author')+' : '+d.author]=1;if(d.journal)names[lb('venue')+' : '+d.journal]=1});
    $('ch-list').innerHTML=Object.keys(names).sort(function(a,b){return a.localeCompare(b,'fr')}).map(function(n){return '<option value="'+esc(n)+'">'}).join('');
    function span(L){var a=L[0].date,b=L[L.length-1].date;return (+b.slice(0,4)-+a.slice(0,4))*12+(+b.slice(5,7)-+a.slice(5,7))+1}
    $('ch-pas').value=span(all)>60?'y':'m';var pasAuto=$('ch-pas').value;
    function build(){
      var a=+$('ch-y0').value,b=+$('ch-y1').value;if(a>b){var t=a;a=b;b=t}
      var fq=$('ch-q').value.trim(),fp=focusParse(fq),key=fp?fp.k:null,m=fp?[0,0,fp.v]:null;
      var dated=all.filter(function(d){var y=+d.date.slice(0,4);return y>=a&&y<=b&&(!key||d[key]===m[2])});
      $('ch-count').textContent=dated.length+' article'+(dated.length>1?'s':'');
      if(!dated.length){ax.innerHTML='';ticks.innerHTML='';ax.insertAdjacentHTML('beforeend','<div class="empty" style="align-self:center;margin:auto">Aucun article daté pour ces réglages.</div>');return}
      var byYear=$('ch-pas').value==='y',buckets=[];
      var y0=+dated[0].date.slice(0,4),m0=+dated[0].date.slice(5,7),y1=+dated[dated.length-1].date.slice(0,4),m1=+dated[dated.length-1].date.slice(5,7);
      if(byYear){for(var y=y0;y<=y1;y++)buckets.push({key:''+y,label:''+y,items:[]})}
      else{var months=(y1-y0)*12+(m1-m0)+1;for(var i=0;i<months;i++){var yy=y0+Math.floor((m0-1+i)/12),mm=(m0-1+i)%12+1;buckets.push({key:yy+'-'+(mm<10?'0':'')+mm,label:MC3[mm-1]+' '+yy,y:yy,m:mm,items:[]})}}
      var idx={};buckets.forEach(function(bk,i){idx[bk.key]=i});
      dated.forEach(function(d){var k=byYear?d.date.slice(0,4):d.date.slice(0,7);buckets[idx[k]].items.push(d)});
      var mx=Math.max.apply(null,buckets.map(function(bk){return bk.items.length}).concat([1])),sqH=Math.max(3,Math.min(10,Math.floor(200/mx)-2));
      ax.innerHTML=buckets.map(function(bk,i){return '<div class="col" data-i="'+i+'" title="'+bk.label+' : '+bk.items.length+' article'+(bk.items.length>1?'s':'')+'" aria-label="'+bk.label+', '+bk.items.length+' articles">'+bk.items.map(function(d){return '<a class="sq" href="#lecture-'+esc(d.id)+'" style="flex-basis:'+sqH+'px;height:'+sqH+'px" title="'+esc(fdate(d.date)+' — '+(d.author||'Anonyme')+', « '+d.title+' », '+d.journal)+'"><span class="sr">'+esc(d.title)+'</span></a>'}).join('')+'</div>'}).join('');
      var every=Math.max(1,Math.ceil(buckets.length/12));
      ticks.innerHTML=buckets.map(function(bk,i){var show=byYear?(i%every===0):(bk.m===1||i===0||buckets.length<=30||i%every===0);return '<span>'+(show?(byYear?bk.label:(bk.m===1||i===0?bk.label:MC3[bk.m-1])):'')+'</span>'}).join('');
    }
    ['ch-y0','ch-y1'].forEach(function(id){$(id).addEventListener('change',build)});
    $('ch-pas').addEventListener('change',build);
    $('ch-q').addEventListener('input',function(){var v=$('ch-q').value.trim();if(!v||names[v])build()});
    $('ch-q').addEventListener('change',build);
    $('ch-reset').addEventListener('click',function(){rg.reset();$('ch-pas').value=pasAuto;$('ch-q').value='';build()});
    build();
  })();
  // Réseau critiques – périodiques : graphe dynamique (forces), nœuds déplaçables, avec filtres
  (function(){
    var host=$('net');
    if(!DATA.some(function(d){return d.author&&d.journal})){host.innerHTML='<div class="empty">Aucune donnée.</div>';$('net-filters').hidden=true;return}
    var NS='http://www.w3.org/2000/svg',W=1000,H=560,run=0;
    // Options des filtres
    var nfR=rangeInit('nf');
    var names={};DATA.forEach(function(d){if(d.author)names[lb('author')+' : '+d.author]=1;if(d.journal)names[lb('venue')+' : '+d.journal]=1});
    $('nf-list').innerHTML=Object.keys(names).sort(function(a,b){return a.localeCompare(b,'fr')}).map(function(n){return '<option value="'+esc(n)+'">'}).join('');
    function isAnon(a){return /^anonyme$/i.test((a||'').trim())}
    function build(){
      var myRun=++run;
      var a=+$('nf-y0').value,b=+$('nf-y1').value;if(a>b){var t=a;a=b;b=t}
      var min=+$('nf-min').value,hideAnon=$('nf-anon').checked,fq=$('nf-q').value.trim(),focus=null;
      var fp=focusParse(fq);if(fp)focus=fp.t+':'+fp.v;
      var arts=DATA.filter(function(d){var y=year(d);return d.author&&d.journal&&(!y||(y>=a&&y<=b))&&!(hideAnon&&isAnon(d.author))});
      var cnt={},pair={};
      arts.forEach(function(d){var c='c:'+d.author,j='j:'+d.journal;cnt[c]=(cnt[c]||0)+1;cnt[j]=(cnt[j]||0)+1;var k=c+'\u0001'+j;pair[k]=(pair[k]||0)+1});
      var keep={};
      if(focus&&cnt[focus]){keep[focus]=1;Object.keys(pair).forEach(function(k){var p=k.split('\u0001');if(p[0]===focus)keep[p[1]]=1;if(p[1]===focus)keep[p[0]]=1})}
      else Object.keys(cnt).forEach(function(id){if(cnt[id]>=min)keep[id]=1});
      var nodes=[],byId={},links=[];
      Object.keys(pair).forEach(function(k){var p=k.split('\u0001');if(!keep[p[0]]||!keep[p[1]])return;
        p.forEach(function(id){if(!byId[id]){var n={id:id,label:id.slice(2),type:id[0],w:cnt[id]};byId[id]=n;nodes.push(n)}});
        links.push({s:byId[p[0]],t:byId[p[1]],w:pair[k]})});
      var nc=nodes.filter(function(n){return n.type==='c'}).length;
      $('nf-count').textContent=nodes.length?nc+' '+lb('author',nc>1,1)+' · '+(nodes.length-nc)+' '+lb('venue',nodes.length-nc>1,1)+' · '+arts.filter(function(d){return byId['c:'+d.author]&&byId['j:'+d.journal]}).length+' articles':'';
      if(!nodes.length){host.innerHTML='<div class="empty">Aucun '+lb('author',0,1)+' ni '+lb('venue',0,1)+' ne correspond à ces filtres.</div>';return}
      nodes.forEach(function(n){n.lw=n.label.length*6.6+8});
      nodes.forEach(function(n,i){var ang=2*Math.PI*i/nodes.length;n.x=W/2+Math.cos(ang)*W*.3+(Math.random()-.5)*40;n.y=H/2+Math.sin(ang)*H*.3+(Math.random()-.5)*40;n.vx=0;n.vy=0;n.r=5+Math.sqrt(n.w)*3;n.nb=[]});
      if(focus&&byId[focus]){byId[focus].x=W/2;byId[focus].y=H/2}
      links.forEach(function(l){l.s.nb.push(l.t);l.t.nb.push(l.s)});
      nodes.forEach(function(n){if(n.type!=='j'||!n.nb.length)return;var x=0,y=0;n.nb.forEach(function(q){x+=q.x;y+=q.y});n.x=x/n.nb.length*0.85+W/2*0.15+(Math.random()-.5)*60;n.y=y/n.nb.length*0.85+H/2*0.15+(Math.random()-.5)*60});
      var svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('role','img');svg.setAttribute('aria-label','Réseau des critiques et des périodiques');
      var gl=document.createElementNS(NS,'g'),gn=document.createElementNS(NS,'g');svg.appendChild(gl);svg.appendChild(gn);host.innerHTML='';host.appendChild(svg);
      links.forEach(function(l){l.el=document.createElementNS(NS,'line');l.el.setAttribute('stroke','#9FB3C8');l.el.setAttribute('stroke-width',1+Math.min(4,l.w));gl.appendChild(l.el)});
      nodes.forEach(function(n){
        var g=document.createElementNS(NS,'g');g.setAttribute('class','nd');g.setAttribute('tabindex','0');g.setAttribute('role','link');g.setAttribute('aria-label',(n.type==='c'?'Critique : ':'Périodique : ')+n.label);
        var c=document.createElementNS(NS,'circle');c.setAttribute('r',n.r);c.setAttribute('fill',n.type==='c'?'#1F4E79':'#B07800');
        if(focus===n.id){c.setAttribute('stroke','#1F1F1F');c.setAttribute('stroke-width','2')}
        var t=document.createElementNS(NS,'text');t.setAttribute('x',n.r+4);t.setAttribute('y',4);t.textContent=n.label;if(n.type==='j')t.setAttribute('font-style','italic');
        var ti=document.createElementNS(NS,'title');ti.textContent=n.label+' : '+n.w+' article'+(n.w>1?'s':'')+' sur la période';
        g.appendChild(ti);g.appendChild(c);g.appendChild(t);gn.appendChild(g);n.el=g;
      });
      function hl(n){nodes.forEach(function(q){q.el.classList.toggle('dim',!!n&&q!==n&&n.nb.indexOf(q)<0);q.el.classList.toggle('hi',q===n)});links.forEach(function(l){l.el.classList.toggle('dim',!!n&&l.s!==n&&l.t!==n)})}
      function open(n){var tb=n.type==='c'?'ix-crit':'ix-per',el=document.createElement('a');el.className='ix-jump';el.dataset.tb=tb;el.dataset.v=n.label;el.href=n.type==='c'?'#index-critiques':'#index-periodiques';el.style.display='none';document.body.appendChild(el);el.click();el.remove()}
      var drag=null,moved=false,heat=1;
      function pt(e){var r=svg.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
      nodes.forEach(function(n){
        n.el.addEventListener('pointerdown',function(e){drag=n;moved=false;n.el.setPointerCapture(e.pointerId);e.preventDefault()});
        n.el.addEventListener('pointermove',function(e){if(drag!==n)return;var p=pt(e);if(Math.abs(p.x-n.x)+Math.abs(p.y-n.y)>2)moved=true;n.x=p.x;n.y=p.y;n.vx=n.vy=0;heat=Math.max(heat,.3)});
        n.el.addEventListener('pointerup',function(){if(drag===n&&!moved)open(n);drag=null});
        n.el.addEventListener('mouseenter',function(){hl(n)});n.el.addEventListener('mouseleave',function(){hl(null)});
        n.el.addEventListener('focus',function(){hl(n)});n.el.addEventListener('blur',function(){hl(null)});
        n.el.addEventListener('keydown',function(e){if(e.key==='Enter')open(n)});
      });
      function step(){
        var k=Math.sqrt(W*H/nodes.length)*.62;
        for(var i=0;i<nodes.length;i++){var p=nodes[i];for(var j=i+1;j<nodes.length;j++){var q=nodes[j],dx=p.x-q.x,dy=p.y-q.y,d2=dx*dx+dy*dy+.01,d=Math.sqrt(d2),f=k*k/d2*1.8;var fx=dx/d*f,fy=dy/d*f;p.vx+=fx;p.vy+=fy;q.vx-=fx;q.vy-=fy;
          var ax0=p.x-p.r,ax1=p.x+p.r+p.lw,bx0=q.x-q.r,bx1=q.x+q.r+q.lw,ox=Math.min(ax1,bx1)-Math.max(ax0,bx0),oy=20-Math.abs(dy);
          if(ox>0&&oy>0){var push=Math.min(ox,oy)*.25,sy=dy>=0?1:-1;p.vy+=sy*push;q.vy-=sy*push;if(ox<oy){var sx=dx>=0?1:-1;p.vx+=sx*push*.5;q.vx-=sx*push*.5}}}}
        links.forEach(function(l){var dx=l.t.x-l.s.x,dy=l.t.y-l.s.y,d=Math.sqrt(dx*dx+dy*dy)||1,f=(d-Math.min(k*1.1,160))*.05;l.s.vx+=dx/d*f;l.s.vy+=dy/d*f;l.t.vx-=dx/d*f;l.t.vy-=dy/d*f});
        nodes.forEach(function(n){n.vx+=(W/2-n.x)*.0015;n.vy+=(H/2-n.y)*.003;n.vx+=(Math.random()-.5)*.25;n.vy+=(Math.random()-.5)*.25;
          if(n!==drag&&!(focus===n.id)){var sp=Math.max(.06,heat);n.x+=Math.max(-12,Math.min(12,n.vx*sp));n.y+=Math.max(-12,Math.min(12,n.vy*sp))}
          n.vx*=.55;n.vy*=.55;n.x=Math.max(n.r+4,Math.min(W-n.lw-n.r-6,n.x));n.y=Math.max(n.r+8,Math.min(H-n.r-8,n.y))});
        heat=Math.max(.06,heat*.985);
      }
      function draw(){links.forEach(function(l){l.el.setAttribute('x1',l.s.x);l.el.setAttribute('y1',l.s.y);l.el.setAttribute('x2',l.t.x);l.el.setAttribute('y2',l.t.y)});nodes.forEach(function(n){n.el.setAttribute('transform','translate('+n.x.toFixed(1)+','+n.y.toFixed(1)+')')})}
      for(var w=0;w<400;w++)step();heat=.25;draw();
      var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
      (function loop(){if(myRun!==run)return;if(host.offsetParent!==null&&!reduce){step();draw()}requestAnimationFrame(loop)})();
    }
    var bt;function later(){clearTimeout(bt);bt=setTimeout(build,150)}
    ['nf-y0','nf-y1','nf-min','nf-anon'].forEach(function(id){$(id).addEventListener('change',build)});
    $('nf-q').addEventListener('input',function(){var v=$('nf-q').value.trim();if(!v||names[v])later()});
    $('nf-q').addEventListener('change',build);
    $('nf-reset').addEventListener('click',function(){nfR.reset();$('nf-min').value='2';$('nf-anon').checked=true;$('nf-q').value='';build()});
    window.netFocus=function(label,type){$('nf-q').value=(type==='c'?lb('author'):lb('venue'))+' : '+label;build()};
    build();
  })();
  // Clusters : regroupement des articles par similarité lexicale (TF-IDF, k-means cosinus, projection ACP 2D), comme dans Risala et APAISE
  (function(){
    var STOP=('a ai aie aient aies ait alors as au aucun aucune aupres auquel aura aurai auraient aurais aurait auras aurez auriez aurions aurons auront aussi autre autres aux auxquelles auxquels avaient avais avait avant avec avez aviez avions avoir avons ayant ayez ayons bien c ca car ce ceci cela celle celles celui cependant certes ces cet cette ceux chacun chaque chez ci comme comment d dans de des desquelles desquels deux devant doit donc dont du duquel durant elle elles en encore entre es est et etaient etais etait etant ete etes etiez etions etre eu eue eues eumes eurent eus eusse eussent eusses eussiez eussions eut eutes eux fois font fut fumes furent fus fusse fussent fusses fussiez fussions fut futes ici il ils j je jusqu jusque l la laquelle le lequel les lesquelles lesquels leur leurs lors lorsque lui m ma mais me meme memes mes moi moins mon n ne ni non nos notre nous on ont ou par parce pas peu peut plus plusieurs pour pourquoi qu quand que quel quelle quelles quels qui quoi s sa sans se sera serai seraient serais serait seras serez seriez serions serons seront ses si sien sienne sont sous soyez soyons suis sur t ta te tes toi ton tous tout toute toutes tres tu un une unes uns vos votre vous y aujourd hui fait faire dit dire etc meme deja ainsi apres tant toujours jamais rien ceux celle cet voila voici ete point peu mm monsieur madame mlle mme son faut peut quelque quelques cela comme entre aussi autant tel telle celui trop fort bon trois chose hier quatre cinq beaucoup assez').split(' ');
    var SW={};STOP.concat(P.stopwords||[]).forEach(function(w){SW[fold(w)]=1});window.STOPFR=SW; // mots grammaticaux + mots exclus propres au projet (project.json : stopwords)
    var PAL=['#1F4E79','#B07800','#2E7D32','#8E3B8E','#C0392B','#00838F','#6D4C41','#5C6BC0'];
    var done=false,NS='http://www.w3.org/2000/svg';
    function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
    var SURF={};
    function toks(t){(t||'').toLowerCase().replace(/’/g,"'").split(/[^a-z\u00e0-\u00ff\u0153\u00e6]+/).forEach(function(w){if(w.length<3)return;var f=fold(w),m=SURF[f]||(SURF[f]={});m[w]=(m[w]||0)+1});return fold(t).replace(/\b(l|d|qu|j|n|s|c|m|t|jusqu|lorsqu|puisqu)'/g,' ').split(/[^a-zà-ÿœæ]+/).filter(function(w){return w.length>2&&!SW[w]&&!/^\d+$/.test(w)})}
    rangeInit('cl');
    function run(){
      var a=+$('cl-y0').value,b=+$('cl-y1').value;if(a>b){var t=a;a=b;b=t}
      var K=+$('cl-k').value,minw=$('cl-short').checked?50:1;$('cl-kv').textContent=K;
      var docs=DATA.filter(function(d){var y=year(d);return (!y||(y>=a&&y<=b))&&(d.text||'').split(/\s+/).length>=minw});
      var host=$('cl-plot'),list=$('cl-groups');
      if(docs.length<K+1){host.innerHTML='<div class="empty">Pas assez d\'articles pour former '+K+' clusters avec ces réglages ('+docs.length+' article'+(docs.length>1?'s':'')+').</div>';list.innerHTML='';$('cl-info').textContent='';return}
      // TF-IDF
      var tk=docs.map(function(d){return toks(d.text)}),df={};
      tk.forEach(function(ws){var s={};ws.forEach(function(w){if(!s[w]){s[w]=1;df[w]=(df[w]||0)+1}})});
      var N=docs.length,voc=Object.keys(df).filter(function(w){return df[w]>=2&&df[w]<=N*.8}).sort(function(x,y){return df[y]-df[x]}).slice(0,3000),vi={};voc.forEach(function(w,i){vi[w]=i});
      var V=voc.length,idf=voc.map(function(w){return Math.log(N/df[w])+1});
      var X=tk.map(function(ws){var c={};ws.forEach(function(w){if(vi[w]!=null)c[vi[w]]=(c[vi[w]]||0)+1});var ix=Object.keys(c).map(Number),vl=ix.map(function(i){return (1+Math.log(c[i]))*idf[i]}),n=Math.sqrt(vl.reduce(function(s,v){return s+v*v},0))||1;return {ix:ix,vl:vl.map(function(v){return v/n})}});
      function dot(x,c){var s=0;for(var i=0;i<x.ix.length;i++)s+=x.vl[i]*c[x.ix[i]];return s}
      // k-means cosinus, initialisation k-means++, graine fixe, 4 essais
      var best=null,R=rng(42);
      for(var trial=0;trial<4;trial++){
        var C=[],first=Math.floor(R()*N);
        function dense(x){var c=new Float64Array(V);for(var i=0;i<x.ix.length;i++)c[x.ix[i]]=x.vl[i];return c}
        C.push(dense(X[first]));
        while(C.length<K){var d2=X.map(function(x){var m=0;C.forEach(function(c){m=Math.max(m,dot(x,c))});return Math.max(0,1-m)}),tot=d2.reduce(function(s,v){return s+v},0),r=R()*tot,j=0;while(j<N-1&&(r-=d2[j])>0)j++;C.push(dense(X[j]))}
        var lab=new Array(N),inertia=0;
        for(var it=0;it<40;it++){
          var ch=false;inertia=0;
          X.forEach(function(x,i){var bk=0,bs=-1;for(var k=0;k<K;k++){var s=dot(x,C[k]);if(s>bs){bs=s;bk=k}}if(lab[i]!==bk){lab[i]=bk;ch=true}inertia+=1-bs});
          C=C.map(function(_,k){var c=new Float64Array(V),n=0;X.forEach(function(x,i){if(lab[i]!==k)return;n++;for(var q=0;q<x.ix.length;q++)c[x.ix[q]]+=x.vl[q]});if(!n)return dense(X[Math.floor(R()*N)]);var nn=0;for(var q=0;q<V;q++)nn+=c[q]*c[q];nn=Math.sqrt(nn)||1;for(q=0;q<V;q++)c[q]/=nn;return c});
          if(!ch)break;
        }
        if(!best||inertia<best.inertia)best={lab:lab.slice(),C:C,inertia:inertia};
      }
      // ACP 2D par itération de puissance sur les données centrées
      // Les textes repris à l'identique (une même dépêche dans plusieurs journaux) ne comptent qu'une fois pour orienter les axes
      var seenT={},U=[];docs.forEach(function(d,i){var k=fold(d.text).replace(/\W+/g,'');if(!seenT[k]){seenT[k]=1;U.push(X[i])}});
      var NU=U.length,mean=new Float64Array(V);U.forEach(function(x){for(var q=0;q<x.ix.length;q++)mean[x.ix[q]]+=x.vl[q]/NU});
      function proj(L,v){var mv=0;for(var q=0;q<V;q++)mv+=mean[q]*v[q];return L.map(function(x){return dot(x,v)-mv})}
      function Xv(v){return proj(U,v)}
      function XTu(u){var r=new Float64Array(V),su=0;u.forEach(function(w,i){su+=w;var x=U[i];for(var q=0;q<x.ix.length;q++)r[x.ix[q]]+=x.vl[q]*w});for(var q=0;q<V;q++)r[q]-=mean[q]*su;return r}
      function pc(prev){var v=new Float64Array(V),R2=rng(7);for(var q=0;q<V;q++)v[q]=R2()-.5;
        for(var it=0;it<80;it++){var w=XTu(Xv(v));if(prev){var p=0;for(q=0;q<V;q++)p+=w[q]*prev[q];for(q=0;q<V;q++)w[q]-=p*prev[q]}var n=0;for(q=0;q<V;q++)n+=w[q]*w[q];n=Math.sqrt(n)||1;for(q=0;q<V;q++)v[q]=w[q]/n}return v}
      var p1=pc(null),p2=pc(p1),xs=proj(X,p1),ys=proj(X,p2);
      // Ordre des clusters par taille, mots caractéristiques (centre du cluster moins moyenne)
      var groups=[];for(var k=0;k<K;k++){var mem=[];best.lab.forEach(function(l,i){if(l===k)mem.push(i)});if(!mem.length)continue;
        var sc=voc.map(function(w,q){return [w,best.C[k][q]-mean[q]]}).sort(function(x,y){return y[1]-x[1]}).slice(0,8).map(function(x){return x[0]});
        sc=sc.map(function(f){var m=SURF[f];return m?Object.keys(m).sort(function(x,y){return m[y]-m[x]})[0]:f});
        groups.push({k:k,mem:mem,kw:sc})}
      groups.sort(function(x,y){return y.mem.length-x.mem.length});groups.forEach(function(g,r){g.col=PAL[r%PAL.length];g.n=r+1});
      var gk={};groups.forEach(function(g){gk[g.k]=g});
      // Nuage de points
      var W=760,H=600,m=34;
      // Bornes robustes : quelques textes très atypiques (dépêches reprises à l'identique) écraseraient le reste du nuage ; ils sont ramenés au bord
      function bounds(v){var o=v.slice().sort(function(x,y){return x-y}),lo=o[Math.floor(o.length*.03)],hi=o[Math.ceil(o.length*.97)-1],pad=(hi-lo)*.12||1;return [lo-pad,hi+pad]}
      var bx=bounds(xs),by=bounds(ys),minx=bx[0],maxx=bx[1],miny=by[0],maxy=by[1];
      xs=xs.map(function(v){return Math.max(minx,Math.min(maxx,v))});ys=ys.map(function(v){return Math.max(miny,Math.min(maxy,v))});
      function sx(v){return m+(v-minx)/((maxx-minx)||1)*(W-2*m)}function sy(v){return H-m-(v-miny)/((maxy-miny)||1)*(H-2*m)}
      var svg='',vb=[0,0,W,H];
      // Enveloppe de chaque cluster : ellipse autour de ses points (centre et écart-type, comme dans Risala)
      groups.forEach(function(g){if(g.mem.length<2)return;var px=g.mem.map(function(i){return sx(xs[i])}),py=g.mem.map(function(i){return sy(ys[i])}),n=px.length;
        var cx=px.reduce(function(a,b){return a+b},0)/n,cy=py.reduce(function(a,b){return a+b},0)/n;
        var rx=Math.max(18,Math.sqrt(px.reduce(function(a,v){return a+(v-cx)*(v-cx)},0)/n)*1.6+8),ry=Math.max(18,Math.sqrt(py.reduce(function(a,v){return a+(v-cy)*(v-cy)},0)/n)*1.6+8);
        svg+='<ellipse class="cl-env" data-g="'+g.n+'" cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" rx="'+rx.toFixed(1)+'" ry="'+ry.toFixed(1)+'" fill="'+g.col+'" fill-opacity=".08" stroke="'+g.col+'" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="5 4"/>';
        vb=[Math.min(vb[0],cx-rx-6),Math.min(vb[1],cy-ry-6),Math.max(vb[2],cx+rx+6),Math.max(vb[3],cy+ry+6)]});
      docs.forEach(function(d,i){var g=gk[best.lab[i]];svg+='<a href="#lecture-'+esc(d.id)+'" class="cl-pt" data-g="'+g.n+'"><circle cx="'+sx(xs[i]).toFixed(1)+'" cy="'+sy(ys[i]).toFixed(1)+'" r="5.5" fill="'+g.col+'" fill-opacity=".8" stroke="#fff" stroke-width="1"><title>'+esc('Cluster '+g.n+' — '+ndate(d.date)+' · '+(d.author||'Anonyme')+', « '+(d.title||'Sans titre')+' », '+(d.journal||''))+'</title></circle></a>'});
      groups.forEach(function(g){var cx=0,cy=0;g.mem.forEach(function(i){cx+=sx(xs[i]);cy+=sy(ys[i])});cx/=g.mem.length;cy/=g.mem.length;
        svg+='<text x="'+cx.toFixed(1)+'" y="'+cy.toFixed(1)+'" text-anchor="middle" dominant-baseline="middle" class="cl-lab" fill="'+g.col+'">'+g.n+'</text>'});
      host.innerHTML='<svg viewBox="'+[vb[0],vb[1],vb[2]-vb[0],vb[3]-vb[1]].map(function(v){return v.toFixed(0)}).join(' ')+'" role="img" aria-label="Clusters des articles, projection en deux dimensions">'+svg+'</svg>';
      list.innerHTML=groups.map(function(g){return '<details class="cl-g" data-g="'+g.n+'" style="border-left-color:'+g.col+'"><summary><span class="cl-badge" style="background:'+g.col+'">C'+g.n+'</span><strong>Cluster '+g.n+'</strong> <span class="ph">'+g.mem.length+' article'+(g.mem.length>1?'s':'')+'</span><span class="cl-kw">'+g.kw.map(esc).join(' · ')+'</span></summary><ul class="tl-list">'+g.mem.map(function(i){var d=docs[i];return '<li>'+ndate(d.date)+' — '+esc(d.author||'Anonyme')+', <a href="#lecture-'+esc(d.id)+'">« '+esc(d.title||'[Sans titre]')+' »</a>, <em>'+esc(d.journal||'')+'</em></li>'}).join('')+'</ul></details>'}).join('');
      $('cl-info').textContent=N+' articles · '+V+' termes · '+groups.length+' clusters · TF-IDF, k-means (cosinus), ACP 2D';
    }
    // Survol d'un cluster dans la liste : met ses points en avant
    $('cl-groups').addEventListener('mouseover',function(e){var s=e.target.closest('.cl-g');$('cl-plot').querySelectorAll('.cl-pt,.cl-env').forEach(function(p){p.classList.toggle('dim',!!s&&p.dataset.g!==s.dataset.g)})});
    $('cl-groups').addEventListener('mouseleave',function(){$('cl-plot').querySelectorAll('.cl-pt,.cl-env').forEach(function(p){p.classList.remove('dim')})});
    function later(){$('cl-info').textContent='Calcul…';setTimeout(run,30)}
    ['cl-y0','cl-y1','cl-short'].forEach(function(id){$(id).addEventListener('change',later)});
    $('cl-k').addEventListener('input',function(){$('cl-kv').textContent=$('cl-k').value});
    $('cl-k').addEventListener('change',later);
    window.clusterInit=function(){if(done)return;done=true;later()};
  })();
  // Nuage de mots (comme dans Risala) : mots les plus fréquents de la période, taille proportionnelle à la fréquence
  (function(){
    var SW=window.STOPFR||{},done=false;
    rangeInit('wc');
    var COLS=['#1F4E79','#2C6CA3','#B07800','#8A5A00','#3E7C4F','#6B4E8E','#A0402C','#1F7A7A'];
    function hcol(w){var h=0;for(var i=0;i<w.length;i++)h=(h*31+w.charCodeAt(i))>>>0;return COLS[h%COLS.length]}
    var cv=document.createElement('canvas').getContext('2d');
    function run(){
      var a=+$('wc-y0').value,b=+$('wc-y1').value;if(a>b){var t=a;a=b;b=t}
      var max=+$('wc-n').value,perDoc=$('wc-doc').checked;$('wc-nv').textContent=max;
      var docs=DATA.filter(function(d){var y=year(d);return !y||(y>=a&&y<=b)});
      var freq={},surf={};
      docs.forEach(function(d){var seen={};
        (d.text||'').toLowerCase().replace(/’/g,"'").replace(/\b(l|d|qu|j|n|s|c|m|t|jusqu|lorsqu|puisqu)'/g,' ').split(/[^a-zà-ÿœæ]+/).forEach(function(w){
          if(w.length<3)return;var f=fold(w);if(SW[f]||/^\d+$/.test(f))return;
          if(perDoc){if(seen[f])return;seen[f]=1}
          freq[f]=(freq[f]||0)+1;var m=surf[f]||(surf[f]={});m[w]=(m[w]||0)+1})});
      var words=Object.keys(freq).sort(function(x,y){return freq[y]-freq[x]}).slice(0,max).map(function(f){var m=surf[f];return [Object.keys(m).sort(function(x,y){return m[y]-m[x]})[0],freq[f],f]});
      var host=$('wc-plot');
      if(!words.length){host.innerHTML='<div class="empty">Aucun mot pour cette période.</div>';$('wc-info').textContent='';return}
      var maxF=words[0][1],minF=words[words.length-1][1],placed=[],items=[],R=(function(s){return function(){s=(s*16807)%2147483647;return s/2147483647}})(7);
      words.forEach(function(wd,i){
        var t=(wd[1]-minF)/((maxF-minF)||1),sz=Math.round(13+Math.pow(t,.72)*46),fw=t>.66?700:t>.33?600:400;
        var rot=i<3?0:(R()<.75?0:-90);
        cv.font=fw+' '+sz+'px system-ui,-apple-system,"Segoe UI",sans-serif';
        var w=cv.measureText(wd[0]).width+4,h=sz*1.1,bw=rot?h:w,bh=rot?w:h;
        for(var st=0;st<1500;st++){var ang=st*.35,r=st*1.4,x=r*Math.cos(ang)*1.5-bw/2,y=r*Math.sin(ang)-bh/2;
          if(!placed.some(function(p){return x<p.x+p.w+3&&x+bw+3>p.x&&y<p.y+p.h+3&&y+bh+3>p.y})){placed.push({x:x,y:y,w:bw,h:bh});items.push({w:wd[0],n:wd[1],f:wd[2],x:x+bw/2,y:y+bh/2,sz:sz,fw:fw,rot:rot});break}}
      });
      var x0=Math.min.apply(null,placed.map(function(p){return p.x}))-10,y0=Math.min.apply(null,placed.map(function(p){return p.y}))-10,x1=Math.max.apply(null,placed.map(function(p){return p.x+p.w}))+10,y1=Math.max.apply(null,placed.map(function(p){return p.y+p.h}))+10;
      var svg='<svg viewBox="'+[x0,y0,x1-x0,y1-y0].map(function(v){return v.toFixed(0)}).join(' ')+'" role="img" aria-label="Nuage des mots les plus fréquents">';
      items.forEach(function(it){svg+='<a href="#corpus" class="wc-w" data-q="'+esc(it.w)+'"><text x="'+it.x.toFixed(1)+'" y="'+it.y.toFixed(1)+'" text-anchor="middle" dominant-baseline="central" font-size="'+it.sz+'" font-weight="'+it.fw+'" fill="'+hcol(it.f)+'"'+(it.rot?' transform="rotate('+it.rot+' '+it.x.toFixed(1)+' '+it.y.toFixed(1)+')"':'')+'><title>'+esc(it.w)+' : '+it.n+(perDoc?' article'+(it.n>1?'s':''):' occurrence'+(it.n>1?'s':''))+' — cliquer pour chercher ce mot dans Exploration</title>'+esc(it.w)+'</text></a>'});
      host.innerHTML=svg+'</svg>';
      $('wc-info').textContent=items.length+' mots · '+docs.length+' articles'+(items.length<words.length?' · '+(words.length-items.length)+' non placés':'');
    }
    $('wc-plot').addEventListener('click',function(e){var a=e.target.closest('.wc-w');if(!a)return;e.preventDefault();$('mots').value=a.dataset.q;location.hash='corpus';setTimeout(function(){applyFilters();var h=$('mots-hint');if(h&&window.liveCount)liveCount()},50)});
    function later(){$('wc-info').textContent='Calcul…';setTimeout(run,30)}
    ['wc-y0','wc-y1','wc-doc','wc-n'].forEach(function(id){$(id).addEventListener('change',later)});
    $('wc-n').addEventListener('input',function(){$('wc-nv').textContent=$('wc-n').value});
    window.wcInit=function(){if(done)return;done=true;later()};
  })();
  // Barres A–Z : filtrent l'index par initiale ; lettres sans entrée grisées
  document.querySelectorAll('.alpha').forEach(function(el){
    var tb=$(el.dataset.tbody),rows=[].slice.call(tb.querySelectorAll('tr[data-k]')),has={};
    rows.forEach(function(r){has[(r.dataset.k[0]||'').toUpperCase()]=1});
    el.innerHTML='<button type="button" class="az on" data-l="">Tout</button>'+'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function(l){return '<button type="button" class="az" data-l="'+l+'"'+(has[l]?'':' disabled')+'>'+l+'</button>'}).join('');
    el.addEventListener('click',function(e){var b=e.target.closest('.az');if(!b||b.disabled)return;
      el.querySelectorAll('.az').forEach(function(x){x.classList.toggle('on',x===b)});
      rows.forEach(function(r){r.style.display=!b.dataset.l||(r.dataset.k[0]||'').toUpperCase()===b.dataset.l?'':'none'})});
  });
  document.querySelectorAll('table.sortable').forEach(function(t){
    var ths=t.tHead.rows[0].cells;
    [].forEach.call(ths,function(th,ci){
      if(th.hasAttribute('data-nosort'))return;
      var label=th.textContent;
      if(th.querySelector('input')){var sb=document.createElement('button');sb.type='button';sb.className='sortb sortmini';sb.title='Trier par '+th.dataset.label;sb.setAttribute('aria-label','Trier par '+th.dataset.label);sb.innerHTML='<span class="arr" aria-hidden="true">↕</span>';th.appendChild(sb)}
      else th.innerHTML='<button type="button" class="sortb"><span class="lab">'+label+'</span> <span class="arr" aria-hidden="true">↕</span></button>';
      th.setAttribute('aria-sort','none');
      th.querySelector('button').addEventListener('click',function(){
        var cur=th.getAttribute('aria-sort'),asc=cur==='none'?!th.hasAttribute('data-desc'):cur!=='ascending';
        [].forEach.call(ths,function(o){if(o.hasAttribute('aria-sort')){o.setAttribute('aria-sort','none');o.querySelector('.arr').textContent='↕'}});
        th.setAttribute('aria-sort',asc?'ascending':'descending');th.querySelector('.arr').textContent=asc?'▲':'▼';
        var tb=t.tBodies[0],groups=[];
        [].forEach.call(tb.rows,function(r){if(r.classList.contains('kw')&&groups.length)groups[groups.length-1].push(r);else groups.push([r])});
        function key(r){var c=r.cells[ci];if(!c)return '';return ((c.dataset&&c.dataset.sort)||c.textContent).trim()}
        groups.sort(function(a,b){var r=key(a[0]).localeCompare(key(b[0]),'fr',{numeric:true,sensitivity:'base'});return asc?r:-r});
        groups.forEach(function(g){g.forEach(function(r){tb.appendChild(r)})});
      });
    });
  });

  // Lecture : annotations, une case par valeur
  var tg=$('toggles'), art=$('article');
  function paintSegs(){
    $('texte').querySelectorAll('.seg').forEach(function(e){
      var cs=(e.dataset.cats||'').split(' ').map(function(x){return x.split(':')[0]}).filter(function(c){return c&&!art.classList.contains('hide-'+c)});
      if(!cs.length){e.style.background='none';return}
      if(cs.length===1){e.style.background=COL[cs[0]]||'#EEE';return}
      var st=100/cs.length;e.style.background='linear-gradient(to bottom,'+cs.map(function(c,i){return (COL[c]||'#EEE')+' '+(i*st)+'% '+((i+1)*st)+'%'}).join(',')+')';
    });
    shrink();
  }
  // « Passages annotés seulement » : replie tout ce qui n'est pas dans une annotation affichée ; « […] » marque les coupes
  function shrink(){
    var box=$('texte');box.querySelectorAll('.gapm').forEach(function(m){m.remove()});box.querySelectorAll('.gap-h').forEach(function(e){e.classList.remove('gap-h')});
    function shown(e){return (e.dataset.cats||'').split(' ').some(function(x){var c=x.split(':')[0];return c&&!art.classList.contains('hide-'+c)})}
    var segs=[].filter.call(box.querySelectorAll('.seg'),shown);
    if(!$('t-shrink').checked||!segs.length)return;
    function keeps(n){return segs.some(function(g){return n===g||n.contains(g)})}
    function mark(p,ref){var m=document.createElement('span');m.className='gapm';m.textContent=' […] ';p.insertBefore(m,ref)}
    var cut=false; // une coupe est en attente de sa marque
    [].slice.call(box.children).forEach(function(b){
      if(!keeps(b)){b.classList.add('gap-h');cut=true;return}
      [].slice.call(b.childNodes).forEach(function(n){
        if(!n.textContent.trim())return;
        if(keeps(n)){if(cut)mark(b,n);cut=false;return}
        if(n.nodeType===3){var w=document.createElement('span');b.replaceChild(w,n);w.appendChild(n);n=w}
        n.classList.add('gap-h');cut=true;
      });
    });
    if(cut)mark(segs[segs.length-1].closest('#texte > *'),null);
  }
  // Partie visible d'un bloc, pour que la recherche dans l'article ne compte pas le texte replié
  function visPart(u){if(!u.closest('#texte')||!$('texte').querySelector('.gap-h'))return u;if(u.closest('.gap-h'))return document.createElement('p');var c=u.cloneNode(true);c.querySelectorAll('.gap-h').forEach(function(x){x.remove()});return c}
  $('t-shrink').addEventListener('change',function(){if($('l-q').value.trim())filterArticle();else paintSegs()});
  window.paintSegs=paintSegs;
  $('t-all').addEventListener('change',function(){var on=this.checked;tg.querySelectorAll('input[data-c]').forEach(function(i){i.checked=on;art.classList.toggle('hide-'+i.dataset.c,!on)});paintSegs()});
  VALS.forEach(function(v){
    var l=document.createElement('label');
    l.innerHTML='<input type="checkbox" data-c="'+v[0]+'" checked> <span class="chip a-'+v[0]+'">'+v[1]+'</span> <span style="color:#555" class="cnt" data-v="'+v[0]+'">(0)</span>';
    tg.appendChild(l);
  });
  tg.addEventListener('change',function(e){
    var t=e.target;
    if(t.dataset.c){art.classList.toggle('hide-'+t.dataset.c,!t.checked);paintSegs();var all=[].every.call(tg.querySelectorAll('input[data-c]'),function(i){return i.checked}),none=![].some.call(tg.querySelectorAll('input[data-c]'),function(i){return i.checked});$('t-all').checked=!none;$('t-all').indeterminate=!all&&!none}
  });
  // Page de lecture
  var CUR=null;
  function hl(el,q){ // surligne q (sans tenir compte des accents ni de la casse) dans les nœuds texte
    var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],n;while((n=w.nextNode()))nodes.push(n);
    var fq=fold(q);
    nodes.forEach(function(t){
      var raw=t.nodeValue,f=fold(raw),i=f.indexOf(fq);if(i<0)return;
      var frag=document.createDocumentFragment(),pos=0;
      while(i>-1){frag.appendChild(document.createTextNode(raw.slice(pos,i)));var m=document.createElement('mark');m.textContent=raw.slice(i,i+fq.length);frag.appendChild(m);pos=i+fq.length;i=f.indexOf(fq,pos)}
      frag.appendChild(document.createTextNode(raw.slice(pos)));t.parentNode.replaceChild(frag,t);
    });
  }
  function matches(el,fq){return fold(el.textContent).indexOf(fq)>-1}
  function filterArticle(){
    if(!CUR)return;
    var q=$('l-q').value.trim(),fq=fold(q);
    $('texte').innerHTML=CUR.html;paintSegs();
    var units=[],shown=0;
    [].forEach.call($('texte').children,function(b){
      if(b.tagName==='BLOCKQUOTE'){[].forEach.call(b.querySelectorAll('.l'),function(l){units.push(l)})}
      else if(b.tagName!=='H3')units.push(b);
    });
    if(!fq){$('l-count').textContent='';return}
    var T=docTerms(q,CUR.id);
    units.forEach(function(u){var vp=visPart(u),ok=T?hasTerm(vp,T):matches(vp,fq);u.classList.toggle('is-hidden',!ok);if(ok){shown++;if(T)hlTerms(u,T);else hl(u,q)}});
    [].forEach.call($('texte').children,function(b){
      if(b.tagName==='H3')b.classList.add('is-hidden');
      if(b.tagName==='BLOCKQUOTE'&&!b.querySelector('.l:not(.is-hidden)'))b.classList.add('is-hidden');
    });
    $('l-count').textContent=shown?shown+' passage'+(shown>1?'s':'')+' sur '+units.length+(shown>1?' contiennent':' contient')+' « '+q+' »':'Aucun passage ne contient « '+q+' »';
  }
  var tmr;$('l-q').addEventListener('input',function(){clearTimeout(tmr);tmr=setTimeout(filterArticle,150)});
  $('l-search').addEventListener('submit',function(e){e.preventDefault();filterArticle()});
  function showArticle(id,q){
    var d=null;DATA.forEach(function(x){if(x.id===id)d=x});if(!d)d=DATA[0];if(!d)return;CUR=d;window.CUR_ID=d.id;mcPaint();
    $('l-title').textContent=d.title||'[Sans titre]';
    $('l-meta').innerHTML='par <a href="#index-critiques" class="ix-jump" data-tb="ix-crit" data-v="'+esc(d.author||'')+'">'+esc(d.author||'—')+'</a> — <em><a href="#index-periodiques" class="ix-jump" data-tb="ix-per" data-v="'+esc(d.journal||'')+'">'+esc(d.journal||'—')+'</a></em>'+(d.place?', '+esc(d.place):'')+', '+fdate(d.date)+(d.page?', p. '+esc(d.page):'');
    $('l-sub').textContent='Source : '+(d.source||'non renseignée')+' · fichier '+(d.file||d.id+'.xml');
    $('l-q').value='';
    filterArticle();
    if(q){var T=docTerms(q,d.id);if(T)hlTerms($('texte'),T);else hl($('texte'),q);var ms=[].filter.call($('texte').querySelectorAll('mark'),function(m){return !m.closest('.gap-h')}),nm=ms.length;$('l-count').textContent=nm?'« '+q+' » : '+nm+' occurrence'+(nm>1?'s':'')+' soulignée'+(nm>1?'s':'')+' dans le texte':'';var fm=ms[0];if(fm)setTimeout(function(){fm.scrollIntoView({block:'center'})},50)}
    var tmp=document.createElement('div');tmp.innerHTML=d.html;
    tg.querySelectorAll('.cnt').forEach(function(c){var n=0;tmp.querySelectorAll('.seg').forEach(function(e){(e.dataset.cats||'').split(' ').forEach(function(x){var p=x.split(':');if(p[0]===c.dataset.v)n+=+(p[1]||1)})});c.textContent='('+n+')'});
    $('t-shrink').disabled=!(d.annotations||[]).length;$('t-shrink').parentNode.title=$('t-shrink').disabled?'Aucune annotation dans cet article':'';
    $('ann-auto').hidden=!(d.annotations||[]).some(function(a){return a.auto});
    $('l-tei').onclick=function(){var b=new Blob([d.tei],{type:'application/xml'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=d.file||d.id+'.xml';document.body.appendChild(a);a.click();a.remove()};
    document.title=(d.title||'[Sans titre]')+' — Ariane';
  }
  window.showArticle=showArticle;

  // Accueil : tableau de bord en quatre rangées de trois blocs (chiffres tirés du corpus, rien de propre à un projet)
  (function(){
    var NF=new Intl.NumberFormat('fr-FR');function f(n){return NF.format(n)}
    function k(id,v,sub,lbl){$(id).innerHTML=v;$(id+'-s').textContent=sub||'';if(lbl)$(id+'-l').textContent=lbl}
    function pl(n,w,p){return f(n)+' '+(n>1?(p||w+'s'):w)}
    var files={},anon=0,mots=0,cat={},catAuto={},catDocs={};
    DATA.forEach(function(d){files[d.file||d.id]=1;if(/^anonyme$/i.test((d.author||'').trim()))anon++;
      mots+=(d.text||'').split(/\s+/).filter(Boolean).length;
      (d.annotations||[]).forEach(function(an){(an.ana||'').split(/\s+/).forEach(function(x){x=x.replace(/^#/,'');if(!x)return;cat[x]=(cat[x]||0)+1;if(an.auto)catAuto[x]=(catAuto[x]||0)+1;(catDocs[x]=catDocs[x]||{})[d.id]=1})})});
    function distinct(key){var o={};DATA.forEach(function(d){if(d[key])o[d[key]]=1});return Object.keys(o).length}
    function docsWith(field){return DATA.filter(function(d){return (d[field]||[]).length}).length}
    // Corpus
    k('k-ans',YEARS.length?(YEARS[0][0]+(YEARS.length>1?'–'+YEARS[YEARS.length-1][0]:'')):'–',YEARS.length?pl(YEARS.length,'année')+' représentée'+(YEARS.length>1?'s':''):'aucune date lisible');
    var nf=Object.keys(files).length;
    k('k-doc',f(DATA.length),'issus de '+pl(nf,'fichier')+' TEI');
    k('k-mots',f(mots),'dans le texte des documents');
    // Métadonnées
    k('k-crit',f(distinct('author')),anon?pl(anon,'document')+' anonyme'+(anon>1?'s':''):lb('author',1,1)+' distincts');
    k('k-per',f(distinct('journal')),lb('venue',1,1)+' distincts');
    var np=distinct('place');k('k-pub',f(np),np?'lieux distincts':'pas encore encodés');
    // Entités
    [['k-pers','pers','persons','encodées'],['k-lieux','lieux','places','encodés'],['k-oeuv','oeuvres','works','encodées']].forEach(function(e){
      var n=ENT[e[1]].length,nd=docsWith(e[2]);k(e[0],f(n),n?'dans '+pl(nd,'document'):'pas encore '+e[3])});
    // Catégories : les trois plus utilisées ; « … » dans les cases restantes
    var LABC={};VALS.forEach(function(v){LABC[v[0]]=v[1]});
    var K=Object.keys(cat).sort(function(a,b){return cat[b]-cat[a]}).slice(0,3);
    [0,1,2].forEach(function(i){var c=K[i],id='k-cat'+(i+1);
      if(c)k(id,f(cat[c]),(catAuto[c]?'dont '+pl(catAuto[c],'automatique'):pl(cat[c],'passage'))+' dans '+pl(Object.keys(catDocs[c]).length,'document'),LABC[c]||(c.charAt(0).toUpperCase()+c.slice(1)));
      else k(id,'…',i===0&&!K.length?'aucune annotation encodée':'','Catégorie')});
  })();

  // Entités : personnes, lieux ou œuvres les plus cités sur la période (citations ou documents)
  (function(){
    var F={pers:['persons','ix-pers','#index-personnes','personne'],lieux:['places','ix-lieux','#index-lieux','lieu'],oeuvres:['works','ix-oeuvres','#index-oeuvres','œuvre']};
    rangeInit('en');
    function build(){
      var a=+$('en-y0').value,b=+$('en-y1').value;if(a>b){var t=a;a=b;b=t}
      var f=F[$('en-type').value],docs=$('en-mode').value==='d',max=+$('en-n').value,m={},tc=0;
      DATA.forEach(function(d){var y=year(d);if(y&&(y<a||y>b))return;(d[f[0]]||[]).forEach(function(p){var e=m[p.key]=m[p.key]||{label:p.label,c:0,d:0};e.c+=p.count;e.d++;tc+=p.count})});
      var L=Object.keys(m).map(function(k){return m[k]}).sort(function(x,y){var vx=docs?x.d:x.c,vy=docs?y.d:y.c;return vy-vx||x.label.localeCompare(y.label,'fr')});
      var n=L.length;$('en-count').textContent=n?n+' '+f[3]+(n>1?(f[3]==='lieu'?'x':'s'):'')+' · '+tc+' citation'+(tc>1?'s':''):'';
      L=L.slice(0,max);var top=L.length?(docs?L[0].d:L[0].c):1;
      $('en-bars').innerHTML=L.map(function(e){var v=docs?e.d:e.c;return '<div class="en-r"><a href="'+f[2]+'" class="ix-jump" data-tb="'+f[1]+'" data-v="'+esc(e.label)+'" title="'+esc(e.label)+'">'+esc(e.label)+'</a><i style="width:'+(v/top*100)+'%"></i><b>'+v+'</b></div>'}).join('');
      $('en-note').hidden=!!(ENT.pers.length||ENT.lieux.length||ENT.oeuvres.length);
    }
    ['en-y0','en-y1','en-type','en-n','en-mode'].forEach(function(id){$(id).addEventListener('change',build)});
    build();
  })();

  // Catégories : évolution des passages annotés par année, pour les catégories cochées (cinq plus fréquentes par défaut)
  (function(){
    var PALC=['#1F4E79','#B07800','#2E7D32','#8E3B8E','#C0392B','#00838F','#6D4C41','#5C6BC0'];
    var LABC={};VALS.forEach(function(v){LABC[v[0]]=v[1]});
    var tot={};DATA.forEach(function(d){(d.annotations||[]).forEach(function(an){(an.ana||'').split(/\s+/).forEach(function(x){x=x.replace(/^#/,'');if(x)tot[x]=(tot[x]||0)+1})})});
    VALS.forEach(function(v){if(!(v[0] in tot))tot[v[0]]=0});
    var CATS=Object.keys(tot).sort(function(a,b){return tot[b]-tot[a]||a.localeCompare(b)});
    function lab(c){return LABC[c]||(c.charAt(0).toUpperCase()+c.slice(1))}
    function col(c,i){return (COL[c]&&COL[c])||PALC[i%PALC.length]}
    var colors={};CATS.forEach(function(c,i){colors[c]=COL[c]?darken(COL[c],.4):PALC[i%PALC.length]});
    $('jg-list').innerHTML=CATS.map(function(c,i){return '<label class="fi"><input type="checkbox" value="'+esc(c)+'"'+(i<5?' checked':'')+'><i style="background:'+colors[c]+'"></i><span class="fn">'+esc(lab(c))+'</span><span class="fc">['+tot[c]+']</span></label>'}).join('')||'<span class="ph">Aucune catégorie.</span>';
    $('jg-f').addEventListener('input',function(){var q=fold(this.value);$('jg-list').querySelectorAll('.fi').forEach(function(r){r.style.display=fold(r.textContent).indexOf(q)>-1?'':'none'})});
    document.addEventListener('click',function(e){var dd=$('jg-dd');if(dd.open&&!dd.contains(e.target))dd.open=false});
    rangeInit('jg');
    var NS='http://www.w3.org/2000/svg';
    function build(){
      var a=+$('jg-y0').value,b=+$('jg-y1').value;if(a>b){var t=a;a=b;b=t}
      var sel=[].map.call($('jg-list').querySelectorAll('input:checked'),function(x){return x.value});
      $('jg-n').textContent='('+sel.length+')';
      var pct=$('jg-mode').value==='p',years=[],per={},all={};
      for(var y=a;y<=b;y++){years.push(y);per[y]={};all[y]=0}
      var n=0,nau=0;DATA.forEach(function(d){var y=year(d);if(!y||y<a||y>b)return;(d.annotations||[]).forEach(function(an){(an.ana||'').split(/\s+/).forEach(function(x){x=x.replace(/^#/,'');if(!x)return;all[y]++;per[y][x]=(per[y][x]||0)+1;if(sel.indexOf(x)>-1){n++;if(an.auto)nau++}})})});
      $('jg-count').textContent=n+' passage'+(n>1?'s':'')+(nau?', dont '+nau+' annoté'+(nau>1?'s':'')+' automatiquement':'');
      var host=$('jg-plot');host.innerHTML='';
      var W=Math.round(host.clientWidth)||1000,H=Math.round(host.clientHeight)||420,ml=50,mr=16,mt=16,mb=34,pw=W-ml-mr,ph=H-mt-mb;
      function v(y,c){var k=per[y][c]||0;return pct?(all[y]?k/all[y]*100:0):k}
      var mx=pct?100:Math.max.apply(null,[4].concat(years.map(function(y){return Math.max.apply(null,[0].concat(sel.map(function(c){return v(y,c)})))})));
      function X(i){return ml+(years.length>1?i/(years.length-1):.5)*pw}function Y(val){return mt+ph-val/mx*ph}
      if(!pct)mx=Math.ceil(mx/4)*4;var g='';for(var k=0;k<=4;k++){var val=mx*k/4,yy=Y(val);g+='<line x1="'+ml+'" x2="'+(W-mr)+'" y1="'+yy+'" y2="'+yy+'" stroke="#E0E0E0"/><text x="'+(ml-8)+'" y="'+(yy+4)+'" text-anchor="end" font-size="12" fill="#555">'+(pct?Math.round(val)+' %':Math.round(val))+'</text>'}
      var step=Math.max(1,Math.ceil(years.length/12));years.forEach(function(y,i){if(i%step===0||i===years.length-1)g+='<text x="'+X(i)+'" y="'+(H-10)+'" text-anchor="middle" font-size="12" fill="#555">'+y+'</text>'});
      if(n)sel.forEach(function(c){g+='<polyline fill="none" stroke="'+colors[c]+'" stroke-width="2" points="'+years.map(function(y,i){return X(i).toFixed(1)+','+Y(v(y,c)).toFixed(1)}).join(' ')+'"/>'});
      host.innerHTML='<svg viewBox="0 0 '+W+' '+H+'">'+g+'<g class="jg-cur"></g></svg><div class="jg-tip" hidden></div>';
      // Infobulle : valeurs de l'année la plus proche du pointeur
      var svg=host.firstChild,cur=svg.querySelector('.jg-cur'),tip=host.lastChild;
      function hide(){cur.innerHTML='';tip.hidden=true}
      function show(e){
        var q=svg.getBoundingClientRect(),mxp=(e.clientX-q.left)/q.width*W,i=Math.round((mxp-ml)/pw*(years.length-1));
        i=Math.max(0,Math.min(years.length-1,i||0));var y=years[i],x=X(i);
        if(!n||!sel.length||mxp<ml-10||mxp>W-mr+10){hide();return}
        cur.innerHTML='<line x1="'+x+'" x2="'+x+'" y1="'+mt+'" y2="'+(mt+ph)+'" stroke="#8A8A8A" stroke-dasharray="3 3"/>'+sel.map(function(c){return '<circle cx="'+x+'" cy="'+Y(v(y,c))+'" r="4" fill="'+colors[c]+'" stroke="#fff" stroke-width="1.5"/>'}).join('');
        tip.innerHTML='<strong>'+y+'</strong>'+sel.map(function(c){var k=per[y][c]||0,p=all[y]?Math.round(k/all[y]*100)+' %':'';return '<span><i style="background:'+colors[c]+'"></i>'+esc(lab(c))+' : '+(pct?(p||'0 %')+' ('+k+')':k+(p?' ('+p+')':''))+'</span>'}).join('');
        tip.hidden=false;var left=x>W/2;tip.style.left=left?'':((x+12)/W*100)+'%';tip.style.right=left?((W-x+12)/W*100)+'%':'';
      }
      svg.addEventListener('pointermove',show);svg.addEventListener('pointerdown',show);svg.addEventListener('pointerleave',hide);
      var leg=$('jg-leg');if(!leg){leg=document.createElement('div');leg.id='jg-leg';leg.className='jg-leg';host.after(leg)}
      leg.innerHTML=sel.map(function(c){return '<span><i style="background:'+colors[c]+'"></i>'+esc(lab(c))+'</span>'}).join('');
      $('jg-note').hidden=CATS.some(function(c){return tot[c]>0});
    }
    ['jg-y0','jg-y1','jg-mode'].forEach(function(id){$(id).addEventListener('change',build)});
    $('jg-list').addEventListener('change',build);
    window.jugBuild=build;build();
  })();

  // Carte du monde (vide tant qu'aucun <pubPlace> n'est encodé). Construite à la première ouverture de l'onglet.
  (function(){
    var map=null;
    rangeInit('mp');
    var js={};DATA.forEach(function(d){if(d.journal)js[d.journal]=1});
    $('mp-list').innerHTML=Object.keys(js).sort(function(a,b){return a.localeCompare(b,'fr')}).map(function(n){return '<option value="'+esc(n)+'">'}).join('');
    window.mapInit=function(){
      if(map){setTimeout(function(){map.invalidateSize()},0);return}
      if(!window.L){$('map').innerHTML='<div class="empty" style="margin:16px">La carte n\'a pas pu être chargée (connexion internet nécessaire).</div>';return}
      map=L.map('map',{worldCopyJump:true,minZoom:2}).setView([35,10],2);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
      setTimeout(function(){map.invalidateSize()},0);
    };
  })();


  // Onglets
  function selectTab(bar,b){bar.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-selected',x===b);var p=$(x.dataset.tab);if(p)p.classList.toggle('on',x===b)});if(b.dataset.tab==='s-clusters'&&window.clusterInit)clusterInit();if(b.dataset.tab==='s-wc'&&window.wcInit)wcInit();if(b.dataset.tab==='s-carte'&&window.mapInit)mapInit();if(b.dataset.tab==='s-jug'&&window.jugBuild)setTimeout(jugBuild,0)}
  document.querySelectorAll('.tabs').forEach(function(t){
    t.addEventListener('click',function(e){var b=e.target.closest('button[data-tab]');if(b)selectTab(t,b)});
  });

  // Routage par ancre
  function route(){
    var id=(location.hash||'#accueil').slice(1), tab=null;
    var ALIAS={chronologie:['visualisations','s-chronologie'],'viz-clusters':['visualisations','s-clusters'],'viz-nuage':['visualisations','s-wc'],'viz-reseau':['visualisations','s-reseau'],'viz-carte':['visualisations','s-carte'],'viz-entites':['visualisations','s-ent'],'viz-jug':['visualisations','s-jug'],'viz-frise':['visualisations',''],'methode-annotation':['apropos','s-annotation']};
    if(ALIAS[id]){tab=ALIAS[id][1];id=ALIAS[id][0]}
    var art=null,aq='';if(id==='lecture'&&DATA.length)art=DATA[0].id;if(id.indexOf('lecture-')===0){var parts=id.slice(8).split('~');art=decodeURIComponent(parts[0]);aq=parts[1]?decodeURIComponent(parts[1]):'';id='lecture'}
    var p=$('p-'+id)||$('p-accueil');
    document.querySelectorAll('.page').forEach(function(x){x.classList.toggle('on',x===p)});
    var crumb=p.dataset.crumb;

    var sec=p.dataset.sec;
    document.querySelectorAll('nav.main > ul > li > a').forEach(function(a){a.classList.toggle('on',a.dataset.sec===sec)});
    document.title=crumb+' — Ariane';
    document.querySelectorAll('.ixnav a').forEach(function(a){if(a.getAttribute('href')==='#'+p.id.slice(2))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    if(art)showArticle(art,aq);
    var tg=tab&&$(tab);if(tg&&tg.classList.contains('tabp')){var vb=document.querySelector('.tabs [data-tab="'+tab+'"]');if(vb)selectTab(vb.parentNode,vb);tg=null}
    if(!tg&&p.id==='p-visualisations'&&!tab)selectTab($('viz-tabs'),$('viz-tabs').querySelector('button'));
    if(tg)setTimeout(function(){window.scrollTo(0,tg.getBoundingClientRect().top+window.scrollY-90)},0);else window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);route();
}

/* Interroger le corpus avec l'IA — même fonctionnement que Risala */
(function(){
  function $(id){return document.getElementById(id)}
  var AI_DEFAULTS={
    anthropic:{url:'https://api.anthropic.com/v1/messages',models:[['claude-haiku-5-5','Claude Haiku — économique (recommandé)'],['claude-sonnet-5-5','Claude Sonnet — plus précis, plus cher']]},
    mistral:{url:'https://api.mistral.ai/v1/chat/completions',models:[['mistral-small-latest','Mistral Small — économique (recommandé)'],['mistral-large-latest','Mistral Large — plus précis, plus cher']]},
    openai:{url:'http://localhost:11434/v1/chat/completions',models:[['qwen3','Qwen 3 (Ollama, gratuit)'],['llama3.2','Llama 3.2 (Ollama, gratuit)']]},
    custom:{url:'',models:[]}
  };
  function aiStore(k,v){try{if(v===undefined)return localStorage.getItem('ariane-ai-'+k);localStorage.setItem('ariane-ai-'+k,v)}catch(e){return null}}
  function aiModelChanged(){var c=$('ai-model-sel').value==='__custom';$('ai-model').style.display=c?'':'none';$('ai-model-lbl').style.display=c?'':'none'}
  function aiProviderChanged(init){
    var prov=$('ai-prov').value,d=AI_DEFAULTS[prov],sel=$('ai-model-sel');
    sel.innerHTML=d.models.map(function(m){return '<option value="'+m[0]+'">'+m[1]+'</option>'}).join('')+'<option value="__custom">Autre modèle…</option>';
    var saved=init&&aiStore('model-'+prov);
    if(saved&&d.models.some(function(m){return m[0]===saved}))sel.value=saved;
    else if(saved){sel.value='__custom';$('ai-model').value=saved}
    aiModelChanged();
    $('ai-url').value=(init&&aiStore('url-'+prov))||d.url;
    $('ai-key').value=aiStore('key-'+prov)||'';
    var local=prov==='openai'||prov==='custom',custom=prov==='custom';
    $('ai-url').style.display=local?'':'none';$('ai-url-lbl').style.display=local?'':'none';
    $('ai-url').placeholder=custom?'https://votre-serveur/v1/chat/completions':'http://localhost:11434/v1/chat/completions';
    document.querySelectorAll('.ai-adv').forEach(function(e){e.style.display=custom?'':'none'});
    sel.style.display=custom?'none':'';sel.previousElementSibling.style.display=custom?'none':'';
    if(custom){sel.value='__custom';aiModelChanged();$('ai-fmt').value=aiStore('fmt-custom')||'openai';$('ai-hdr').value=aiStore('hdr-custom')||''}
  }
  function aiCurrentModel(){var v=$('ai-model-sel').value;return v==='__custom'?$('ai-model').value.trim():v}
  function selectedArticles(){
    var data=window.CORPUS||[];
    var vis=data.filter(function(d){var tr=document.getElementById('row-'+d.id);return tr&&tr.style.display!=='none'});
    return vis.map(function(d,i){
      var t=d.text.length>8000?d.text.slice(0,8000)+' […]':d.text;
      return 'A'+(i+1)+' ['+d.id+'] '+(d.author||'Anonyme')+', « '+d.title+' », '+d.journal+', '+d.date+(d.page?', p. '+d.page:'')+'.\nTexte : '+t;
    });
  }
  async function sendAI(){
    var q=$('ai-q').value.trim(); if(!q)return;
    var prov=$('ai-prov').value,model=aiCurrentModel(),maxTok=+$('ai-len').value||400;
    var url=(prov==='openai'||prov==='custom')?($('ai-url').value.trim()||AI_DEFAULTS[prov].url):AI_DEFAULTS[prov].url;
    var fmt=prov==='custom'?$('ai-fmt').value:(prov==='anthropic'?'anthropic':'openai');
    var extra={},status=$('mstatus'),resp=$('mresponse'),btn=$('msend');
    if(prov==='custom'&&$('ai-hdr').value.trim()){try{extra=JSON.parse($('ai-hdr').value)}catch(e){status.textContent='ERREUR : les en-têtes doivent être du JSON valide';return}}
    var key=$('ai-key').value.trim();
    if(!model){status.textContent='ERREUR : indiquez le nom du modèle';return}
    if(prov==='custom'&&!url){status.textContent="ERREUR : indiquez l'URL du point d'accès";return}
    if((prov==='anthropic'||prov==='mistral')&&!key){status.textContent="ERREUR : indiquez une clé d'API";return}
    var arts=selectedArticles();
    if(!arts.length){status.textContent='ERREUR : aucun article ne correspond aux filtres';return}
    aiStore('prov',prov);aiStore('model-'+prov,model);aiStore('key-'+prov,key);aiStore('len',String(maxTok));if(prov==='openai'||prov==='custom')aiStore('url-'+prov,url);
    if(prov==='custom'){aiStore('fmt-custom',fmt);aiStore('hdr-custom',$('ai-hdr').value.trim())}
    btn.disabled=true;status.textContent='TRAITEMENT… ('+arts.length+' articles envoyés)';resp.classList.remove('visible');
    var system="Tu es un assistant spécialisé dans l'analyse de corpus textuels. Tu analyses le corpus présenté sur cette plateforme. Voici les articles sélectionnés ("+arts.length+" articles) :\n\n"+arts.join('\n')+"\n\nRéponds dans la langue de la question, de façon précise et structurée. Cite toujours les identifiants des articles (A1, A2…) quand tu t'y réfères. N'invente rien qui ne figure pas dans les articles."+(maxTok<=400?' Sois bref : 300 mots au plus.':maxTok<=1000?' Sois concis : 750 mots au plus.':'');
    try{
      var res,data,text;
      if(fmt==='anthropic'){
        res=await fetch(url,{method:'POST',headers:Object.assign({'Content-Type':'application/json'},key?{'x-api-key':key}:{},{'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},extra),body:JSON.stringify({model:model,max_tokens:maxTok,system:system,messages:[{role:'user',content:q}]})});
        data=await res.json();
        text=data.content?data.content.map(function(c){return c.text||''}).join(''):null;
        if(!text)throw new Error((data.error&&data.error.message)||('HTTP '+res.status));
      }else{
        var headers={'Content-Type':'application/json'};if(key)headers.Authorization='Bearer '+key;Object.assign(headers,extra);
        res=await fetch(url,{method:'POST',headers:headers,body:JSON.stringify({model:model,max_tokens:maxTok,messages:[{role:'system',content:system},{role:'user',content:q}]})});
        data=await res.json();
        text=(data.choices&&data.choices[0]&&data.choices[0].message&&data.choices[0].message.content)||(data.message&&data.message.content)||null;
        if(!text)throw new Error((data.error&&data.error.message)||data.message||('HTTP '+res.status));
      }
      resp.textContent=text;resp.classList.add('visible');status.textContent='✓ RÉPONSE REÇUE';
    }catch(err){status.textContent='ERREUR : '+err.message}
    btn.disabled=false;
  }
  $('ai-prov').addEventListener('change',function(){aiProviderChanged()});
  $('ai-model-sel').addEventListener('change',aiModelChanged);
  $('msend').addEventListener('click',sendAI);
  document.querySelectorAll('.ai-open').forEach(function(b){b.addEventListener('click',function(){$('overlay').classList.add('open');$('ai-q').focus()})});
  $('ai-close').addEventListener('click',function(){$('overlay').classList.remove('open')});
  $('overlay').addEventListener('click',function(e){if(e.target===$('overlay'))$('overlay').classList.remove('open')});
  var p=aiStore('prov');if(p&&AI_DEFAULTS[p])$('ai-prov').value=p;
  aiProviderChanged(true);
  var len=aiStore('len');if(len)$('ai-len').value=len;
})();

/* Icônes ⓘ : ouverture au clic (et au survol ou au focus, en CSS) ; Échap ou clic ailleurs pour fermer */
document.addEventListener('click',function(e){var b=e.target.closest('.info-b');document.querySelectorAll('.info.open').forEach(function(i){if(!b||i!==b.parentNode){i.classList.remove('open');i.querySelector('.info-b').setAttribute('aria-expanded','false')}});
  if(b){var o=b.parentNode.classList.toggle('open');b.setAttribute('aria-expanded',o)}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.info.open').forEach(function(i){i.classList.remove('open');i.querySelector('.info-b').setAttribute('aria-expanded','false')})});

/* Changement de langue : on reste sur la page en cours */
(function(){
  var EN={'Exploration':'Exploration','Visualisations':'Visualisations','Index':'Index','À propos':'About'};
  var links=[].slice.call(document.querySelectorAll('nav.main>ul>li>a'));
  links.forEach(function(a){a.dataset.fr=a.textContent});
  function setLang(l){
    try{localStorage.setItem('ariane-lang',l)}catch(e){}
    document.documentElement.lang=l;
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});
    links.forEach(function(a){a.textContent=l==='en'?(EN[a.dataset.fr]||a.dataset.fr):a.dataset.fr});
    document.getElementById('langnote').hidden=l!=='en';
    var cr=document.getElementById('credit');if(cr)cr.textContent=cr.dataset[l]||cr.dataset.fr;
  }
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang)})});
  var saved=null;try{saved=localStorage.getItem('ariane-lang')}catch(e){}
  if(saved==='en')setLang('en');
})();


/* ===== Chargement du corpus =====
   Source des données : les fichiers XML-TEI du dossier corpus/tei/,
   dont la liste est donnée par corpus/liste.json. Rien n'est intégré à cette page.
   Les métadonnées sont lues dans teiHeader/fileDesc/sourceDesc/bibl,
   à défaut dans le <head> de l'article (jamais dans <keywords>). */
(function(){
  var MOIS={janvier:1,'février':2,fevrier:2,mars:3,avril:4,mai:5,juin:6,juillet:7,'août':8,aout:8,septembre:9,octobre:10,novembre:11,'décembre':12,decembre:12};
  var ROMAN=/^[IVXL]+$/, MOISRE=/^(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)$/i;
  function norm(t){return (t||'').replace(/\s+/g,' ')}
  function esc(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function txt(el){return el?norm(el.textContent).trim():''}
  function first(root,sel){return root.querySelector(sel)}
  // Annotation automatique : <seg resp="#auto"> (déclaré dans l'en-tête par <respStmt xml:id="auto">)
  function isAuto(el){return (el.getAttribute('resp')||'').split(/\s+/).indexOf('#auto')>-1}
  function inline(el){
    var out='';
    el.childNodes.forEach(function(n){
      if(n.nodeType===3){out+=esc(norm(n.nodeValue));return}
      if(n.nodeType!==1)return;
      var inner=inline(n),rend=n.getAttribute('rend')||'';
      if(n.localName==='hi'){
        if(rend.indexOf('sup')>-1)inner='<sup>'+inner+'</sup>';
        if(rend.indexOf('italic')>-1)inner='<em class="ent ent-title">'+inner+'</em>';
        if(rend.indexOf('bold')>-1)inner='<strong>'+inner+'</strong>';
      }else if(n.localName==='title'){inner='<em class="ent ent-title">'+inner+'</em>'}
      else if(n.localName==='persName'||n.localName==='placeName'){inner='<span class="ent ent-'+n.localName+'">'+inner+'</span>'}
      else if((n.localName==='seg'||n.localName==='s')&&n.getAttribute('ana')){
        var TX=window.TAXO||{};function LABF(a){return TX[a]||(a.charAt(0).toUpperCase()+a.slice(1))}
        var cnt={},order=[];(n.getAttribute('ana')||'').split(/\s+/).forEach(function(a){a=a.replace(/^#/,'');if(!a)return;if(!cnt[a]){cnt[a]=0;order.push(a)}cnt[a]++});
        if(order.length){
          var au=isAuto(n);inner='<span class="seg'+(au?' auto" title="Annotation automatique, non relue':'')+'" data-cats="'+esc(order.map(function(a){return a+':'+cnt[a]}).join(' '))+'" data-label="'+esc(order.map(LABF).join(' '))+'">'+inner+
            order.map(function(a){return '<sup class="sl a-'+esc(a)+'">'+esc(LABF(a).toUpperCase())+(cnt[a]>1?' ×'+cnt[a]:'')+(au?' · AUTO':'')+'</sup>'}).join('')+'</span>';
        }
      }
      out+=inner;
    });
    return out;
  }
  function metaFromBibl(doc){return metaOfBibl(first(doc,'teiHeader sourceDesc bibl'))}
  // Notice <bibl> : dans l'en-tête (fichier d'un article) ou dans le <div> d'un article de recueil
  function metaOfBibl(b){
    if(!b)return {};
    var d=first(b,'date'),m={author:txt(first(b,'author')),title:txt(first(b,'title[level="a"]')),journal:txt(first(b,'title[level="j"]')),
      place:txt(first(b,'pubPlace')),date:d?(d.getAttribute('when')||''):'',page:txt(first(b,'biblScope[unit="page"]')),source:txt(first(b,'distributor'))};
    var r=first(b,'ref[target]');if(r)m.url=r.getAttribute('target');
    var pn=first(b,'pubPlace placeName[ref]');if(pn)m.placeRef=pn.getAttribute('ref');
    Object.keys(m).forEach(function(k){if(!m[k])delete m[k]});return m;
  }
  // Lecture d'un <head> de référence : « Auteur, « Titre », Périodique, 12 mai 1876, p. 3. »
  // Tolère les variantes rencontrées : virgule ou guillemet manquant, « 1er », « mai1876 », date avant le périodique, pas de titre.
  var DRE=/(\d{1,2})\s*(?:er|e)?\s*(janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre)\s*(\d{4})/i;
  var MYRE=/\b(janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre)\s*(\d{4})\b/i,YRE=/\b(1[89]\d{2}|20[0-2]\d)\b/;
  function clean(t){return (t||'').replace(/^[\s,;:–—\-»«.]+|[\s,;:–—\-»«]+$/g,'')}
  function parseHead(h){
    var full=txt(h);if(!full)return null;
    var q=full.indexOf('«');
    var itals=[].filter.call(h.querySelectorAll('hi'),function(x){return /italic/.test(x.getAttribute('rend')||'')}).map(txt).filter(Boolean);
    var m={},author,titleEnd,after;
    if(q>-1){
      author=full.slice(0,q);var c=full.indexOf('»',q);
      if(c>-1){m.title=full.slice(q+1,c);titleEnd=c+1}
      else{ // guillemet fermant absent : le titre s'arrête au périodique en italique ou à la date
        var dd=DRE.exec(full.slice(q))||YRE.exec(full.slice(q+1)),lim=dd?q+dd.index:full.length,stop=-1;
        itals.forEach(function(t){var i=full.lastIndexOf(t,lim);if(i>q&&i>stop)stop=i});
        if(stop<0)stop=lim;
        m.title=full.slice(q+1,stop);titleEnd=stop}
    }else{var k=full.search(/[,–—]/);author=k>-1?full.slice(0,k):'';titleEnd=k>-1?k+1:0}
    after=full.slice(titleEnd);
    var d=DRE.exec(after),my=d?null:MYRE.exec(after),yo=null;if(!d&&!my){var ys=after.replace(/p\.?\s*\d[\d\s–-]*\.?\s*$/,'').match(/\b(1[89]\d{2}|20[0-2]\d)\b/g);if(ys)yo=[null,ys[ys.length-1]]} // un livre : l'année de publication est la dernière citée
    if(!d&&q<0&&(full.indexOf(',')<0||!(my||yo)))return null; // simple intertitre (mois, année…)
    m.author=clean(author);m.title=clean(m.title);
    if(d){var mo=MOIS[d[2].toLowerCase().replace('û','u')]||MOIS[d[2].toLowerCase()];if(mo)m.date=d[3]+'-'+(mo<10?'0':'')+mo+'-'+(+d[1]<10?'0':'')+(+d[1])}
    else if(my){var mo2=MOIS[my[1].toLowerCase().replace('û','u')]||MOIS[my[1].toLowerCase()];m.date=my[2]+(mo2?'-'+(mo2<10?'0':'')+mo2:'')}
    else if(yo)m.date=yo[1];
    var jt=itals.map(function(t){return [after.indexOf(t),t]}).filter(function(x){return x[0]>-1}).sort(function(x,y){return x[0]-y[0]})[0];
    if(jt){var j=jt[0],seg=after.slice(j),dd2=DRE.exec(seg)||MYRE.exec(seg),cut=seg.indexOf(',');if(dd2&&(cut<0||dd2.index<cut))cut=dd2.index;
      var jj=clean(cut>-1?seg.slice(0,cut):seg);if(jt[1].length>jj.length)jj=clean(jt[1]);m.journal=jj.replace(/\.$/,'')}
    else{var rest=after.replace(DRE,'').replace(MYRE,'').replace(YRE,'').replace(/p\.?\s*\d[\d\s–-]*\.?\s*$/,'');m.journal=clean(rest.split(',').map(clean).filter(Boolean)[0]||'')}
    var p=/p\.?\s*(\d+(?:\s*[–-]\s*\d+)?)\s*\.?\s*$/.exec(full);if(p)m.page=p[1].replace(/\s/g,'');
    Object.keys(m).forEach(function(k){if(!m[k])delete m[k]});
    return m;
  }
  function ents(list,sel){var m={},o=[];list(sel).forEach(function(p){var label=txt(p),key=(p.getAttribute('ref')||'').replace(/^#/,'')||label;if(!label)return;if(!m[key]){m[key]={key:key,label:label,count:0};o.push(m[key])}m[key].count++});return o}
  // Un fichier peut contenir un article ou un recueil d'articles (un <div> par article, regroupés par mois).
  // Chaque <div> dont le <head> est une référence d'article devient un article de l'interface.
  function parseTEI(file,xml){
    var doc=new DOMParser().parseFromString(xml,'application/xml');
    if(doc.querySelector('parsererror'))throw new Error('XML mal formé : '+file);
    // Taxonomie des annotations (<category xml:id><catDesc>) : noms affichés des catégories
    [].forEach.call(doc.getElementsByTagName('category'),function(c){var id=c.getAttribute('xml:id'),dsc=c.getElementsByTagName('catDesc')[0];if(id&&dsc&&txt(dsc))(window.TAXO=window.TAXO||{})[id]=txt(dsc)});
    var stem=file.replace(/\.xml$/i,''),body=first(doc,'text body'),arts=[];
    if(body)[].forEach.call(body.querySelectorAll('div'),function(dv){
      var h=[].filter.call(dv.children,function(c){return c.localName==='head'})[0];if(!h)return;
      var m=parseHead(h);if(m){dv.setAttribute('data-art','1');arts.push({el:dv,meta:m})}
    });
    var bibl=metaFromBibl(doc),retro=/RetroNews/i.test(txt(body));
    if(!arts.length)arts=[{el:body,meta:{}}];
    return arts.map(function(a,i){
      var scope=a.el,single=arts.length===1;
      function own(el){var c=el.closest('[data-art]');return scope===body?true:c===scope}
      function list(sel){return scope?[].filter.call(scope.querySelectorAll(sel),function(el){return own(el)&&!el.closest('bibl')}):[]}
      var m={};Object.keys(a.meta).forEach(function(k){m[k]=a.meta[k]});
      if(!m.date&&a.el&&a.el!==body){ // date déduite du contexte : intertitre de mois englobant et année du nom de fichier
        var fy=/^(\d{4})/.exec(stem),mo3=0,p=a.el.parentNode;
        while(p&&p!==body&&!mo3){var hh=[].filter.call(p.children||[],function(c){return c.localName==='head'})[0],t3=hh?txt(hh).toLowerCase():'';if(MOIS[t3])mo3=MOIS[t3];p=p.parentNode}
        if(fy)m.date=fy[1]+(mo3?'-'+(mo3<10?'0':'')+mo3:'');
      }
      if(single)Object.keys(bibl).forEach(function(k){m[k]=bibl[k]});
      // Notice propre à l'article (recueils) : elle prime sur le <head> et sur l'en-tête
      var ownB=a.el&&a.el!==body?[].filter.call(a.el.children,function(c){return c.localName==='bibl'})[0]:null;
      if(ownB){var ob=metaOfBibl(ownB);Object.keys(ob).forEach(function(k){m[k]=ob[k]})}
      if(retro&&!m.source)m.source='RetroNews';
      var blocks=[],verses=[],texts=[],np=0;
      function flush(){if(verses.length){blocks.push('<blockquote class="verse">'+verses.map(function(v){return '<span class="l">'+v+'</span>'}).join('')+'</blockquote>');verses=[]}}
      list('p, quote, l').forEach(function(el){
        if(el.localName==='p'&&el.closest('quote'))return;
        if(el.localName==='l'&&!el.closest('quote'))return;
        if(el.localName==='quote'&&el.querySelector('l'))return;
        var t=txt(el);if(!t||/RetroNews/.test(t))return;
        texts.push(t);var hh=inline(el).trim();
        if(el.localName!=='p'||(el.getAttribute('rend')||'').indexOf('citation')>-1){verses.push(hh);return}
        flush();
        if(ROMAN.test(t)||MOISRE.test(t))blocks.push('<h3 class="sec">'+esc(t)+'</h3>');else{blocks.push('<p>'+hh+'</p>');np++}
      });
      flush();
      var xid=a.el&&a.el.getAttribute?a.el.getAttribute('xml:id'):'';
      return {id:single?stem:stem+'-'+(xid||('a'+(i+1))),file:file,author:m.author||'',title:m.title||'',journal:m.journal||'',place:m.place||'',date:m.date||'',
        page:m.page||'',source:m.source||'',url:m.url||'',placeRef:m.placeRef||'',paragraphs:np,
        annotations:list('seg[ana], s[ana]').map(function(s){return {ana:s.getAttribute('ana'),text:txt(s),auto:isAuto(s)}}),
        persons:ents(list,'persName'),places:ents(list,'placeName'),works:ents(list,'title'),
        html:blocks.join(''),text:texts.join(' '),tei:xml,multi:!single};
    });
  }
  // Un même article peut figurer dans un fichier isolé et dans un recueil annuel : on ne le garde qu'une fois.
  function dedupe(all){
    var seen={},out=[];
    function key(d){return [d.date,d.author,d.title,d.journal].join('|').toLowerCase().replace(/[^a-z0-9|]+/g,'')}
    all.filter(function(d){return !d.multi}).concat(all.filter(function(d){return d.multi})).forEach(function(d){
      var k=key(d);if(d.date&&d.title&&seen[k])return;seen[k]=1;out.push(d)});
    return out;
  }
  function fail(msg){
    var p=document.createElement('p');p.className='legend';p.setAttribute('role','alert');p.style.cssText='background:#FDECEC;border:1px solid #E3A1A1;padding:10px 14px;font-size:14px;margin:0 0 16px';
    p.innerHTML='<strong>Le corpus n\'a pas pu être chargé.</strong> '+esc(msg)+' — Ouvrez le site par un serveur web : lancez <code>run.bat</code> (Windows) ou <code>run.sh</code> (Mac, Linux), ou consultez la version en ligne.';
    document.querySelector('main').prepend(p);
  }
  // project.json (facultatif) : en cas d'erreur de syntaxe, on indique la ligne fautive
  function loaded(){document.querySelectorAll('.loading').forEach(function(l){l.remove()})}
  function loadProjet(){
    return fetch('project.json',{cache:'no-cache'}).then(function(r){return r.ok?r.text():''},function(){return ''}).then(function(t){
      if(!t)return {};
      try{return JSON.parse(t)}catch(e){var mm=/line (\d+)/.exec(e.message),pp=/position (\d+)/.exec(e.message),ln=mm?+mm[1]:pp?t.slice(0,+pp[1]).split('\n').length:null;
        window.PROJET_ERR='Le fichier project.json contient une erreur'+(ln?' à la ligne '+ln:'')+' (guillemet ou virgule manquant ?). Les réglages par défaut sont utilisés.';return {}}
    });
  }
  window.TAXO={};
  loadProjet().then(function(p){window.PROJET=p;if(window.PROJET_ERR)setTimeout(function(){var q=document.createElement('p');q.className='legend';q.setAttribute('role','alert');q.textContent=window.PROJET_ERR;document.querySelector('main').prepend(q)},0);return fetch('corpus/liste.json',{cache:'no-cache'})}).then(function(r){if(!r.ok)throw new Error('corpus/liste.json introuvable');return r.json()})
    .then(function(list){return Promise.all(list.map(function(f){return fetch('corpus/tei/'+f,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('fichier introuvable : corpus/tei/'+f);return r.text()}).then(function(x){return parseTEI(f,x)})}))})
    .then(function(data){data=dedupe([].concat.apply([],data));data.sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0});window.CORPUS=data;startApp();loaded()})
    .catch(function(e){loaded();window.CORPUS=[];startApp();var m=e.message||String(e);fail(/fetch|NetworkError|Load failed/i.test(m)?'Le navigateur bloque la lecture des fichiers quand la page est ouverte directement depuis le disque.':m)});
})();
}
})();

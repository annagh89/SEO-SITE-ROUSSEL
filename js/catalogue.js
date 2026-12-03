// Catalogue des bouquets
// Les bouquets sont chargés depuis data/bouquets.json, puis affichés dans la page.

const liste = document.querySelector('#liste-bouquets');
const filtres = document.querySelector('#filtres');

let bouquets = [];

function formaterPrix(prix) {
  return prix.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
}

// 1. Կմախքային (Skeleton) քարտեր՝ նախքան JSON-ի բեռնվելը CLS-ը կանխելու համար
function afficherSkeletons(nombre = 6) {
  const skeletonCard = `
    <li class="overflow-hidden rounded-2xl bg-creme shadow-sm animate-pulse" aria-hidden="true">
      <div class="aspect-4/3 w-full bg-encre/10"></div>
      <div class="p-6">
        <div class="h-6 w-2/3 rounded bg-encre/10"></div>
        <div class="mt-3 h-4 w-full rounded bg-encre/10"></div>
        <div class="mt-2 h-4 w-4/5 rounded bg-encre/10"></div>
        <div class="mt-6 flex items-center justify-between">
          <div class="h-6 w-16 rounded bg-encre/10"></div>
          <div class="h-5 w-24 rounded bg-encre/10"></div>
        </div>
      </div>
    </li>`;
  liste.innerHTML = Array(nombre).fill(skeletonCard).join('');
}

function carte(bouquet, index) {
  let attributsImage = 'loading="lazy" decoding="async"';
  if (index === 0) {
    attributsImage = 'fetchpriority="high" decoding="sync"';
  } else if (index < 3) {
    attributsImage = 'decoding="async"';
  }

  //
  const imageWebp = bouquet.image.replace(/\.(jpg|jpeg|png)$/i, '.webp');

  return `
    <li class="overflow-hidden rounded-2xl bg-creme shadow-sm">
      <img src="${imageWebp}" alt="${bouquet.alt}" class="aspect-4/3 w-full object-cover" width="480" height="360" ${attributsImage}>
      <div class="p-6">
        <h3 class="font-titre text-xl font-bold">${bouquet.nom}</h3>
        <p class="mt-2 text-sm text-encre/80">${bouquet.description}</p>
        <div class="mt-6 flex items-center justify-between">
          <p class="text-lg font-semibold text-bordeaux">${formaterPrix(bouquet.prix)}</p>
          <a href="https://boutique.fleurs-roussel.fr/?bouquet=${bouquet.id}" rel="noopener" class="font-semibold text-framboise underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-framboise">
            Commander<span class="sr-only"> le bouquet ${bouquet.nom}</span>
          </a>
        </div>
      </div>
    </li>`;
}

function afficher(occasion) {
  const choisis = occasion === 'toutes'
      ? bouquets
      : bouquets.filter((b) => b.occasions.includes(occasion));
  liste.innerHTML = choisis.map((b, index) => carte(b, index)).join('');
}

function afficherFiltres(occasions) {
  const boutons = [{ id: 'toutes', libelle: 'Toutes' }, ...occasions];
  filtres.innerHTML = boutons.map((o) => `
    <button type="button" data-occasion="${o.id}"
      class="rounded-full border-2 border-framboise px-4 py-1 text-sm font-semibold text-framboise aria-pressed:bg-framboise aria-pressed:text-white"
      aria-pressed="${o.id === 'toutes'}">${o.libelle}</button>`).join('');
}

filtres.addEventListener('click', (evenement) => {
  const bouton = evenement.target.closest('button');
  if (!bouton) return;
  filtres.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === bouton)));
  afficher(bouton.dataset.occasion);
});

async function charger() {

  afficherSkeletons(6);

  try {
    const reponse = await fetch('data/bouquets.json');
    if (!reponse.ok) throw new Error('Erreur de chargement du catalogue');
    const donnees = await reponse.json();
    bouquets = donnees.bouquets;
    afficherFiltres(donnees.occasions);
    afficher('toutes');
  } catch (erreur) {
    liste.innerHTML = '<li class="col-span-full text-center text-bordeaux">Impossible de charger les bouquets pour le moment.</li>';
  }
}

charger();
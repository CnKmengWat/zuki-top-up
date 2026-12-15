const cards = [...document.querySelectorAll('.game-card')];
const packs = [...document.querySelectorAll('.pack')];
const selectedImage = document.getElementById('selectedImage');
const selectedGameText = document.getElementById('selectedGame');
const selectedCurrency = document.getElementById('selectedCurrency');
const summaryGame = document.getElementById('summaryGame');
const summaryPack = document.getElementById('summaryPack');
const summaryPrice = document.getElementById('summaryPrice');
const packages = document.getElementById('packages');
const comingPanel = document.getElementById('comingPanel');
const zoneLabel = document.getElementById('zoneLabel');
const playerId = document.getElementById('playerId');
const zoneId = document.getElementById('zoneId');
const result = document.getElementById('result');
const orderBtn = document.getElementById('orderBtn');
let currentGame = cards[0];
let currentPack = packs[0];

function choosePack(pack) {
  packs.forEach(item => item.classList.toggle('selected', item === pack));
  currentPack = pack;
  summaryPack.textContent = pack.dataset.pack;
  summaryPrice.textContent = pack.dataset.price;
}

packs.forEach(pack => pack.addEventListener('click', () => choosePack(pack)));

function chooseGame(card, shouldScroll = true) {
  currentGame = card;
  cards.forEach(item => item.classList.toggle('active', item === card));
  const name = card.dataset.short || card.dataset.game;
  const currency = card.dataset.currency || '';
  const isDemo = card.dataset.status === 'demo';
  const art = card.querySelector('.cover img');
  if (art) selectedImage.src = art.src;
  else {
    selectedImage.src = 'https://cardmarkaz.com/topup/mlbb.webp';
    selectedImage.style.filter = 'grayscale(1)';
  }
  selectedImage.alt = name + ' artwork';
  selectedGameText.textContent = name;
  selectedCurrency.textContent = currency;
  summaryGame.textContent = name;
  packages.hidden = !isDemo;
  comingPanel.hidden = isDemo;
  zoneLabel.hidden = !isDemo;
  zoneId.required = isDemo;
  summaryPack.textContent = isDemo ? currentPack.dataset.pack : 'មិនទាន់មានកញ្ចប់';
  summaryPrice.textContent = isDemo ? currentPack.dataset.price : 'មិនទាន់កំណត់';
  orderBtn.disabled = !isDemo;
  orderBtn.innerHTML = isDemo ? 'បន្តការបញ្ជាទិញ <span>→</span>' : 'កំពុងរៀបចំការភ្ជាប់';
  result.textContent = isDemo
    ? 'MLBB ជា DEMO ប៉ុណ្ណោះ។ មិនទាន់ទទួលប្រាក់ ឬបញ្ចូលពេជ្រពិតទេ។'
    : 'ហ្គេមនេះអាចចុចជ្រើសរើសបាន ប៉ុន្តែមិនទាន់ទទួលការបញ្ជាទិញទេ រហូតដល់ភ្ជាប់ API អ្នកផ្គត់ផ្គង់។';
  result.style.color = isDemo ? '#d5b978' : '#f0bf83';
  playerId.placeholder = 'បញ្ចូល Player ID របស់ ' + name;
  zoneId.value = '';
  playerId.value = '';
  if (shouldScroll) document.getElementById('topup').scrollIntoView({behavior:'smooth',block:'start'});
}
cards.forEach(card => card.addEventListener('click', () => chooseGame(card)));
orderBtn.addEventListener('click', () => {
  if (currentGame.dataset.status !== 'demo') return;
  const player = playerId.value.trim();
  const zone = zoneId.value.trim();
  const payment = document.querySelector('input[name="payment"]:checked')?.value || 'KHQR';
  if (!player) {
    result.textContent = 'សូមបញ្ចូល Player ID ជាមុនសិន។';
    playerId.focus();
    return;
  }
  if (!zone) {
    result.textContent = 'សូមបញ្ចូល Zone ID របស់ Mobile Legends។';
    zoneId.focus();
    return;
  }
  result.textContent = 'ព័ត៌មានត្រូវបានបំពេញ៖ ' + player + ' (' + zone + ') · ' + currentPack.dataset.pack + ' · ' + payment + '។ នេះគ្រាន់តែជា DEMO មិនទាន់មានការទូទាត់ ឬបញ្ចូលពេជ្រពិតទេ។';
});
chooseGame(cards[0], false);

const packs = [...document.querySelectorAll('.pack')];
const gameCards = [...document.querySelectorAll('.game-card')];
const summaryPack = document.getElementById('summaryPack');
const summaryPrice = document.getElementById('summaryPrice');
const summaryGame = document.getElementById('summaryGame');
const selectedGameLabel = document.getElementById('selectedGame');
const packageNotice = document.getElementById('packageNotice');
let selectedPack = packs[0];
let selectedGame = gameCards[0];

function choosePack(pack) {
  packs.forEach(p => p.classList.remove('selected'));
  pack.classList.add('selected');
  selectedPack = pack;
  summaryPack.textContent = pack.dataset.pack;
  summaryPrice.textContent = pack.dataset.price;
}

packs.forEach(pack => pack.addEventListener('click', () => choosePack(pack)));

gameCards.forEach(card => card.addEventListener('click', () => {
  gameCards.forEach(item => item.classList.remove('active'));
  card.classList.add('active');
  selectedGame = card;
  const game = card.dataset.game;
  selectedGameLabel.textContent = game;
  summaryGame.textContent = game;
  const isMlbb = card.dataset.status === 'demo';
  document.getElementById('topup').hidden = !isMlbb;
  document.querySelector('.checkout').hidden = !isMlbb;
  document.getElementById('how').hidden = !isMlbb;
  packageNotice.textContent = isMlbb
    ? 'កញ្ចប់ និងតម្លៃយោងតាម DiGi Cambodia។ សូមពិនិត្យតម្លៃម្ដងទៀត មុនបើកការលក់ពិត។'
    : 'ហ្គេមនេះត្រូវការភ្ជាប់ API អ្នកផ្គត់ផ្គង់ និងកំណត់កញ្ចប់/តម្លៃ មុនអាចទទួលការបញ្ជាទិញបាន។';
  packageNotice.style.color = isMlbb ? '#f3d99c' : '#ffcf91';
  document.getElementById('playerId').placeholder = isMlbb ? 'បញ្ចូល Player ID' : 'បញ្ចូល Player ID របស់ ' + game;
  document.getElementById('zoneId').placeholder = isMlbb ? 'បញ្ចូល Zone ID' : 'Zone / Server ID ប្រសិនបើហ្គេមត្រូវការ';
  if (!isMlbb) {
    summaryPack.textContent = 'មិនទាន់ភ្ជាប់';
    summaryPrice.textContent = 'មិនទាន់កំណត់';
  } else {
    choosePack(selectedPack);
  }
}));

document.getElementById('orderBtn').addEventListener('click', () => {
  const player = document.getElementById('playerId').value.trim();
  const zone = document.getElementById('zoneId').value.trim();
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const result = document.getElementById('result');
  if (!player) {
    result.textContent = 'សូមបញ្ចូល Player ID ជាមុនសិន។';
    result.style.color = '#ffbd80'; return;
  }
  if (selectedGame.dataset.status !== 'demo') {
    result.textContent = 'ហ្គេមនេះមិនទាន់អាចបញ្ជាទិញបានទេ។ ត្រូវភ្ជាប់ Top-up API និងកំណត់កញ្ចប់ជាមុនសិន។';
    result.style.color = '#ffbd80'; return;
  }
  if (!zone) {
    result.textContent = 'សូមបញ្ចូល Zone ID របស់ Mobile Legends។';
    result.style.color = '#ffbd80'; return;
  }
  result.textContent = 'គំរូការបញ្ជាទិញ៖ ' + selectedGame.dataset.game + ' • ' + selectedPack.dataset.pack + ' • Player ID ' + player + ' (' + zone + ') • ' + payment + '។ មិនទាន់មានការទូទាត់ពិតទេ។';
  result.style.color = '#f2d28a';
});
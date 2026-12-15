const cards = [...document.querySelectorAll('.game-card')];
const selectedImage = document.getElementById('selectedImage');
const selectedGameText = document.getElementById('selectedGame');
const selectedCurrency = document.getElementById('selectedCurrency');
const summaryGame = document.getElementById('summaryGame');
const summaryPack = document.getElementById('summaryPack');
const summaryPrice = document.getElementById('summaryPrice');
const packages = document.getElementById('packages');
const comingPanel = document.getElementById('comingPanel');
const passOffers = document.getElementById('passOffers');
const passNote = document.getElementById('passNote');
const zoneLabel = document.getElementById('zoneLabel');
const playerId = document.getElementById('playerId');
const zoneId = document.getElementById('zoneId');
const result = document.getElementById('result');
const orderBtn = document.getElementById('orderBtn');
let currentGame = cards[0];
let currentPack = null;

// កញ្ចប់តាមប្រភេទរូបិយប័ណ្ណរបស់ហ្គេមនីមួយៗ។ តម្លៃក្រៅពី MLBB មិនទាន់កំណត់ទេ។
const packageCatalog = {
  'Mobile Legends: Bang Bang': [['42','Diamonds','$0.87'],['86','Diamonds','$1.39'],['172','Diamonds','$2.79'],['257','Diamonds','$3.99'],['514','Diamonds','$8.05'],['600','Diamonds','$9.39'],['706','Diamonds','$10.85'],['792','Diamonds','$12.25'],['878','Diamonds','$13.59']],
  'Free Fire': [['100','Diamonds'],['310','Diamonds'],['520','Diamonds'],['1,060','Diamonds'],['2,180','Diamonds'],['5,600','Diamonds']],
  'PUBG Mobile': [['60','UC','$0.96'],['325','UC','$4.68'],['660','UC','$9.56']],
  'Call of Duty: Mobile': [['115','CP','$1.29'],['253','CP','$2.59'],['529','CP','$5.19'],['794','CP','$7.79'],['1,053','CP','$10.39'],['1,323','CP','$12.99'],['2,760','CP','$25.99']],
  'Honor of Kings': [['80','Tokens'],['400','Tokens'],['800','Tokens'],['1,200','Tokens'],['2,400','Tokens'],['4,000','Tokens']],
  'Genshin Impact': [['60','Genesis Crystals'],['300','Genesis Crystals'],['980','Genesis Crystals'],['1,980','Genesis Crystals'],['3,280','Genesis Crystals'],['6,480','Genesis Crystals']],
  'Honkai: Star Rail': [['60','Oneiric Shards'],['300','Oneiric Shards'],['980','Oneiric Shards'],['1,980','Oneiric Shards'],['3,280','Oneiric Shards'],['6,480','Oneiric Shards']],
  'Roblox': [['80','Robux'],['400','Robux'],['800','Robux'],['1,700','Robux'],['4,500','Robux'],['10,000','Robux']],
  'Blood Strike': [['100','Gold'],['300','Gold'],['500','Gold'],['1,000','Gold'],['2,000','Gold'],['5,000','Gold']],
  'FC Mobile': [['100','FC Points'],['500','FC Points'],['1,050','FC Points'],['2,200','FC Points'],['5,750','FC Points']],
  'eFootball': [['100','Coins'],['300','Coins'],['600','Coins'],['1,050','Coins'],['2,150','Coins'],['3,300','Coins']],
  'Delta Force': [['60','Game Credits'],['300','Game Credits'],['680','Game Credits'],['1,280','Game Credits'],['3,280','Game Credits']],
};

// តម្លៃ Pass ដែលមានប្រភពតម្លៃបញ្ជាក់នៅកម្ពុជា។
const officialPassCatalog = {
  'Mobile Legends: Bang Bang': [
    {name:'Weekly Pass',price:'$1.75'},
    {name:'Weekly Elite Pack',price:'$0.89'},
    {name:'Weekly Pass + 172 Diamonds',price:'$4.49'},
    {name:'Monthly Elite Pack',price:'$4.55'},
    {name:'Weekly Pass ×3',price:'$5.19'},
    {name:'Twilight Pass',price:'$8.99'}
  ],
  'Free Fire': ['Weekly Membership','Weekly Membership Lite','Monthly Membership','Booyah Pass'],
  'PUBG Mobile': [
    {name:'Prime 1 Month',price:'$0.93'},
    {name:'Prime 3 Months',price:'$2.78'},
    {name:'Prime 6 Months',price:'$5.56'},
    {name:'Prime 12 Months',price:'$11.12'},
    {name:'Prime Plus 1 Month',price:'$9.27'},
    {name:'Elite Pass LV1–50',price:'$5.58'},
    {name:'Elite Pass LV1–100',price:'$11.26'},
    {name:'Elite Pass Plus LV1–100',price:'$27.35'}
  ],
  'Call of Duty: Mobile': ['Premium Battle Pass','Ground Forces Subscription'],
  'Honor of Kings': ['Weekly Card','Weekly Card Plus','Monthly Card'],
  'Genshin Impact': ['Blessing of the Welkin Moon'],
  'Honkai: Star Rail': ['Express Supply Pass'],
  'Roblox': ['Roblox Premium'],
  'Blood Strike': ['Strike Pass'],
  'FC Mobile': ['Star Pass'],
  'eFootball': ['Match Pass — Value','Match Pass — Premium'],
  'Delta Force': ['Monthly Card']
};

function choosePack(pack) {
  [...packages.querySelectorAll('.pack')].forEach(item => item.classList.toggle('selected', item === pack));
  currentPack = pack;
  summaryPack.textContent = pack.dataset.pack;
  summaryPrice.textContent = pack.dataset.price || 'មិនទាន់កំណត់';
}

function renderPackages(card) {
  const game = card.dataset.game;
  const list = packageCatalog[game] || [];
  packages.innerHTML = '';
  list.forEach((entry, index) => {
    const [amount, unit, price] = entry;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pack';
    button.dataset.pack = amount + ' ' + unit;
    if (price) button.dataset.price = price;
    button.innerHTML = '<b></b><small></small><strong></strong>';
    button.querySelector('b').textContent = amount;
    button.querySelector('small').textContent = unit;
    button.querySelector('strong').textContent = price || 'កំពុងផ្ទៀងផ្ទាត់';
    button.addEventListener('click', () => choosePack(button));
    packages.appendChild(button);
    if (index === 0) currentPack = button;
  });
  if (currentPack) choosePack(currentPack);
}

function renderOfficialPasses(card) {
  const names = officialPassCatalog[card.dataset.game] || [];
  passOffers.innerHTML = '';
  names.forEach(name => {
    const item = document.createElement('div');
    item.className = 'pass-offer';
    const title = document.createElement('b');
    title.textContent = name;
    const price = document.createElement('span');
    price.textContent = typeof name === 'string' ? 'កំពុងផ្ទៀងផ្ទាត់' : (name.price || 'កំពុងផ្ទៀងផ្ទាត់');
    if (typeof name !== 'string') title.textContent = name.name;
    item.append(title, price);
    passOffers.appendChild(item);
  });
  passNote.textContent = 'តម្លៃយោងទីផ្សារកម្ពុជា។ តម្លៃអាចប្រែប្រួលតាម Server/Region និងអ្នកផ្គត់ផ្គង់; សូមផ្ទៀងផ្ទាត់មុនបញ្ជាទិញ។';
}

function chooseGame(card, shouldScroll = true) {
  currentGame = card;
  cards.forEach(item => item.classList.toggle('active', item === card));
  const name = card.dataset.short || card.dataset.game;
  const currency = card.dataset.currency || '';
  const isDemo = card.dataset.status === 'demo';
  const art = card.querySelector('.cover img');
  selectedImage.src = art ? art.src : (card.dataset.image || 'https://cardmarkaz.com/topup/mlbb.webp');
  selectedImage.style.filter = art ? '' : 'grayscale(1)';
  selectedImage.alt = name + ' artwork';
  selectedGameText.textContent = name;
  selectedCurrency.textContent = currency;
  summaryGame.textContent = name;
  renderPackages(card);
  comingPanel.hidden = false;
  renderOfficialPasses(card);
  zoneLabel.hidden = !isDemo;
  zoneId.required = isDemo;
  zoneId.value = '';
  playerId.value = '';
  playerId.placeholder = 'បញ្ចូល Player ID / UID របស់ ' + name;
  orderBtn.disabled = !isDemo;
  orderBtn.innerHTML = isDemo ? 'បន្តការបញ្ជាទិញ <span>→</span>' : 'កំពុងរៀបចំការភ្ជាប់';
  result.textContent = isDemo
    ? 'MLBB ជា DEMO ប៉ុណ្ណោះ។ មិនទាន់ទទួលប្រាក់ ឬបញ្ចូលពេជ្រពិតទេ។'
    : 'កញ្ចប់ខាងលើបង្ហាញតាមរូបិយប័ណ្ណរបស់ហ្គេម។ តម្លៃ និងការបញ្ចូលពិតត្រូវរង់ចាំការភ្ជាប់ API អ្នកផ្គត់ផ្គង់។';
  result.style.color = isDemo ? '#d5b978' : '#f0bf83';
  const notice = comingPanel.querySelector('p');
  if (notice) notice.textContent = 'កញ្ចប់ត្រូវបានរៀបចំតាមរូបិយប័ណ្ណហ្គេម។ តម្លៃពិតនឹងបង្ហាញក្រោយភ្ជាប់អ្នកផ្គត់ផ្គង់ និងពិនិត្យតំបន់សេវាកម្ម។';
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
  result.textContent = 'ព័ត៌មានត្រូវបានបំពេញ៖ ' + player + ' (' + zone + ') · ' + (currentPack?.dataset.pack || '') + ' · ' + payment + '។ នេះគ្រាន់តែជា DEMO មិនទាន់មានការទូទាត់ ឬបញ្ចូលពេជ្រពិតទេ។';
});
chooseGame(cards[0], false);

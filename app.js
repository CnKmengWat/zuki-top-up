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

// តម្លៃលក់ដែលបានកំណត់តាមបញ្ជីរបស់ម្ចាស់ ZUKI TOP UP។
const packageCatalog = {
  'Mobile Legends: Bang Bang': [['14','Diamonds'],['42','Diamonds','$0.87'],['78+8','Diamonds','$1.39'],['156','Diamonds'],['234','Diamonds'],['625','Diamonds'],['1,250','Diamonds'],['2,500','Diamonds']],
  'Free Fire': [['25','Diamonds','$0.29'],['100','Diamonds','$0.99'],['310','Diamonds','$2.89'],['520','Diamonds','$4.79'],['1,060','Diamonds','$9.49'],['2,180','Diamonds','$19.40'],['5,600','Diamonds','$46.99'],['11,500','Diamonds','$96.99']],
  'PUBG Mobile': [['60','UC','$0.96'],['300+25','UC','$4.68'],['660','UC','$9.56'],['1,800','UC'],['3,850','UC'],['8,100','UC']],
  'Call of Duty: Mobile': [['115','CP','$1.29'],['253','CP','$2.59'],['529','CP','$5.19'],['794','CP','$7.79'],['1,053','CP','$10.39'],['1,323','CP','$12.99'],['2,760','CP','$25.99']],
  'Honor of Kings': [['16','Tokens'],['80','Tokens','$0.99'],['240','Tokens'],['400','Tokens'],['560','Tokens'],['830','Tokens'],['1,245','Tokens'],['2,508','Tokens']],
  'Genshin Impact': [['60','Genesis Crystals','$1.10'],['300','Genesis Crystals'],['980','Genesis Crystals'],['1,980','Genesis Crystals'],['3,280','Genesis Crystals'],['6,480','Genesis Crystals']],
  'Honkai: Star Rail': [['60','Oneiric Shards'],['300','Oneiric Shards'],['980','Oneiric Shards'],['1,980','Oneiric Shards'],['3,280','Oneiric Shards'],['6,480','Oneiric Shards']],
  'Roblox': [['80','Robux'],['400','Robux'],['800','Robux'],['1,700','Robux'],['4,500','Robux'],['10,000','Robux']],
  'Blood Strike': [['100','Gold'],['300','Gold'],['500','Gold'],['1,000','Gold'],['2,000','Gold'],['5,000','Gold']],
  'FC Mobile': [['40','FC Points','$0.41'],['100','FC Points'],['500','FC Points'],['1,050','FC Points'],['2,200','FC Points'],['5,750','FC Points'],['12,000','FC Points']],
  'eFootball': [['100','Coins'],['300','Coins'],['600','Coins'],['1,050','Coins'],['2,150','Coins'],['3,300','Coins']],
  'Delta Force': [['60','Coins','$0.81'],['300','Coins'],['680','Coins'],['1,280','Coins'],['3,280','Coins']],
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
  'Free Fire': [
    {section:'Bundle Deals',items:[
      {name:'Weekly Lite ×2',price:'$0.70'},{name:'Weekly Lite ×3',price:'$1.05'},{name:'Weekly Lite ×5',price:'$1.75'},
      {name:'Weekly ×2',price:'$3.18'},{name:'Weekly ×3',price:'$4.77'},{name:'Weekly ×5',price:'$7.95'},
      {name:'Monthly ×2',price:'$15.36'},{name:'Monthly ×3',price:'$23.04'},{name:'Monthly ×5',price:'$38.40'},
      {name:'Monthly Pass ×10',price:'$76.80'},{name:'Monthly + Weekly + Weekly Lite',price:'$9.62',detail:'3 items'}
    ]},
    {section:'Best Selling',items:[
      {name:'Monthly Pass',price:'$7.68',hot:true},
      {name:'Monthly Pass — Discount',price:'$7.59',hot:true},
      {name:'Monthly Pass — Discount',price:'$7.39',hot:true},
      {name:'Monthly Pass — Discount (Level 1+)',price:'$7.29',hot:true,level:'Level 1',soldOut:true},
      {name:'Monthly Pass — Discount (Level 2+)',price:'$7.28',hot:true,level:'Level 2',soldOut:true},
      {name:'Monthly Pass — Discount (Level 3+)',price:'$6.99',hot:true,level:'Level 3'},
      {name:'Monthly Pass (Level 4+)',price:'$2.00',hot:true,level:'Level 4'},
      {name:'Weekly Pass',price:'$1.59',hot:true},
      {name:'Weekly Pass — Discount',price:'$1.49',hot:true,soldOut:true},
      {name:'Level Up Lv 30',price:'$1.10',hot:true},
      {name:'Level Up Lv 25',price:'$0.79',hot:true},
      {name:'Level Up Lv 20',price:'$0.79',hot:true},
      {name:'Level Up Lv 15',price:'$0.79',hot:true},
      {name:'Level Up Lv 10',price:'$0.79',hot:true},
      {name:'Level Up Lv 6',price:'$0.39',hot:true},
      {name:'Weekly Lite',price:'$0.35',hot:true},
      {name:'Weekly Pass (Level 3+)',price:'$0.10',hot:true,level:'Level 3'}
    ]}
  ],
  'PUBG Mobile': [
    {name:'PRIME PLUS 1 ខែ',price:'$9.27'},
    {name:'PRIME PLUS 3 ខែ',price:'$27.79'}
  ],
  'Call of Duty: Mobile': ['Premium Battle Pass','Ground Forces Subscription'],
  'Honor of Kings': ['Weekly Card','Weekly Card Plus','Monthly Card'],
  'Genshin Impact': [
    {name:'Welkin Moon',price:'$5.95'}
  ],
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
  currentPack = null;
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
    button.querySelector('strong').textContent = price || 'តម្លៃមិនទាន់កំណត់';
    button.addEventListener('click', () => choosePack(button));
    packages.appendChild(button);
    if (index === 0) currentPack = button;
  });
  if (currentPack) choosePack(currentPack);
}

function renderOfficialPasses(card) {
  const offers = officialPassCatalog[card.dataset.game] || [];
  passOffers.innerHTML = '';
  if (card.dataset.game === 'Free Fire') {
    passOffers.classList.add('free-fire-offers');
    offers.forEach(group => {
      const section = document.createElement('section');
      section.className = 'offer-section';
      const heading = document.createElement('h3');
      heading.textContent = group.section;
      section.appendChild(heading);
      const grid = document.createElement('div');
      grid.className = 'offer-grid';
      group.items.forEach(offer => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'pass-offer offer-select' + (offer.soldOut ? ' sold-out' : '');
        item.disabled = !!offer.soldOut;
        const title = document.createElement('b');
        title.textContent = (offer.hot ? '🔥 ' : '') + offer.name;
        const price = document.createElement('span');
        price.textContent = offer.soldOut ? 'Sold out' : offer.price;
        item.append(title, price);
        if (!offer.soldOut) item.addEventListener('click', () => { passOffers.querySelectorAll('.offer-select').forEach(x => x.classList.toggle('selected', x === item)); currentPack = {dataset:{pack:offer.name,price:offer.price}}; summaryPack.textContent = offer.name; summaryPrice.textContent = offer.price; });
        if (offer.level || offer.detail) {
          const note = document.createElement('small');
          note.textContent = offer.level ? 'Requires ' + offer.level : offer.detail;
          item.appendChild(note);
        }
        grid.appendChild(item);
      });
      section.appendChild(grid);
      passOffers.appendChild(section);
    });
    passNote.textContent = 'FREE FIRE KH / MY / SG · Bundle Deals និង Best Selling តាមបញ្ជីតម្លៃដែលបានផ្ដល់។ កញ្ចប់ដែល Sold out មិនអាចជ្រើសបាន។';
  } else {
    passOffers.classList.remove('free-fire-offers');
    offers.forEach(offer => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'pass-offer offer-select';
      const title = document.createElement('b');
      const price = document.createElement('span');
      if (typeof offer === 'string') {
        title.textContent = offer;
        price.textContent = 'តម្លៃមិនទាន់កំណត់';
      } else {
        title.textContent = offer.name;
        price.textContent = offer.price || 'តម្លៃមិនទាន់កំណត់';
      }
      item.append(title, price);
      item.addEventListener('click', () => { passOffers.querySelectorAll('.offer-select').forEach(x => x.classList.toggle('selected', x === item)); currentPack = {dataset:{pack:title.textContent,price:price.textContent}}; summaryPack.textContent = title.textContent; summaryPrice.textContent = price.textContent; });
      passOffers.appendChild(item);
    });
    passNote.textContent = 'ជ្រើសរើសកញ្ចប់ Pass របស់ហ្គេម។ តម្លៃដែលមិនទាន់បានបញ្ជាក់នឹងមិនបង្ហាញជាតម្លៃស្មានទេ។';
  }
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

document.querySelectorAll('.featured-card').forEach(button => {
  button.addEventListener('click', () => {
    const target = cards.find(card => card.dataset.game === button.dataset.targetGame);
    if (target) chooseGame(target);
  });
});

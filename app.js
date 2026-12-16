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

const guideContent = {
 'Mobile Legends: Bang Bang': {title:'Mobile Legends · Diamonds & Pass',fields:'User ID + Zone ID',steps:['បើក Mobile Legends ហើយចុចរូប Profile។','ចម្លង User ID និងលេខ Zone ID ក្នុងវង់ក្រចក។','បញ្ចូលទាំងពីរនៅខាងក្រោម រួចជ្រើស Diamonds ឬ Pass។'],note:'ត្រូវបញ្ចូល User ID និង Zone ID ឲ្យត្រឹមត្រូវ។'},
 'Free Fire': {title:'Free Fire · Diamonds & Membership',fields:'Player ID · Server KH / MY / SG',steps:['បើក Free Fire ហើយចុច Profile។','ចម្លងលេខ UID នៅក្រោមឈ្មោះអ្នកលេង។','ជ្រើសតំបន់ KH / MY / SG និងកញ្ចប់ Diamonds ឬ Pass។'],note:'កញ្ចប់ និងតំបន់អាចខុសគ្នា។ ពិនិត្យឲ្យត្រូវមុនបង់ប្រាក់។'},
 'PUBG Mobile': {title:'PUBG Mobile · UC & Membership',fields:'Character ID',steps:['បើក PUBG Mobile ហើយចុច Avatar/Profile។','ចម្លង Character ID ដែលបង្ហាញក្រោមឈ្មោះ។','ជ្រើស UC ឬ Prime / Prime Plus។'],note:'កុំផ្ដល់ Password ឬ OTP។'},
 'Honor of Kings': {title:'Honor of Kings · Tokens & Cards',fields:'Player ID / UID',steps:['បើក Profile ក្នុងហ្គេម។','ចម្លង Player ID របស់អ្នក។','ជ្រើស Tokens ឬ Weekly Card ដែលត្រូវការ។'],note:'សូមពិនិត្យ Region របស់គណនីមុនបញ្ជាទិញ។'},
 'Genshin Impact': {title:'Genshin Impact · Genesis Crystals',fields:'UID + Server Region',steps:['បើក Paimon Menu ហើយមើល UID។','ជ្រើស Server Region ឲ្យត្រូវនឹងគណនី។','ជ្រើស Genesis Crystals ឬ Welkin Moon។'],note:'UID និង Server Region ត្រូវតែត្រូវគ្នា។'},
 'Honkai: Star Rail': {title:'Honkai: Star Rail · Oneiric Shards',fields:'UID + Server Region',steps:['បើក Profile ក្នុងហ្គេម។','ចម្លង UID និងពិនិត្យ Server Region។','ជ្រើស Oneiric Shards ឬ Express Supply Pass។'],note:'កុំប្រើ UID ពី Server ផ្សេង។'},
 'Roblox': {title:'Roblox · Robux',fields:'Roblox Username / User ID',steps:['ចូលទៅ Profile Roblox របស់អ្នក។','ចម្លង Username ឬ User ID តាមប្រភេទផលិតផល។','ជ្រើស Robux ឬ Gift Card ដែលមានសម្រាប់តំបន់អ្នក។'],note:'Robux និង Gift Card មានលក្ខខណ្ឌខុសគ្នា។'},
 'Blood Strike': {title:'Blood Strike · Gold & Strike Pass',fields:'Player ID',steps:['បើក Profile ក្នុង Blood Strike។','ចម្លង Player ID។','ជ្រើស Gold ឬ Strike Pass។'],note:'ពិនិត្យតំបន់គណនីមុនជ្រើសកញ្ចប់។'},
 'Call of Duty: Mobile': {title:'Call of Duty: Mobile · CP',fields:'Player UID',steps:['បើក Profile ក្នុង COD Mobile។','ចម្លង UID របស់អ្នកលេង។','ជ្រើស CP ឬ Battle Pass។'],note:'កុំផ្ដល់ពាក្យសម្ងាត់គណនី។'},
 'FC Mobile': {title:'FC Mobile · FC Points',fields:'User ID',steps:['បើក Profile/Settings ក្នុង FC Mobile។','រក និងចម្លង User ID។','ជ្រើស FC Points ឬ Star Pass។'],note:'សូមពិនិត្យ Region និងប្រភេទកញ្ចប់។'},
 'eFootball': {title:'eFootball · Coins & Match Pass',fields:'User ID',steps:['បើក User Information ក្នុងហ្គេម។','ចម្លង User ID។','ជ្រើស Coins ឬ Match Pass។'],note:'ផលិតផលអាចអាស្រ័យលើ Platform និង Region។'},
 'Delta Force': {title:'Delta Force · Game Credits',fields:'Player ID',steps:['បើក Profile ក្នុង Delta Force។','ចម្លង Player ID។','ជ្រើសកញ្ចប់ Credits ដែលត្រូវការ។'],note:'ពិនិត្យ Platform និង Region មុនទិញ។'}
};
const guidePanel = document.createElement('section');
guidePanel.className = 'game-guide';
guidePanel.id = 'gameGuide';
const topupLayout = document.querySelector('.topup-layout');
if (topupLayout) topupLayout.before(guidePanel);
function renderGameGuide(card) {
 const guide = guideContent[card.dataset.game];
 if (!guide || !guidePanel) return;
 guidePanel.innerHTML = '';
 const heading = document.createElement('div');
 heading.className = 'guide-heading';
 const title = document.createElement('h3');
 title.textContent = guide.title;
 const fields = document.createElement('span');
 fields.textContent = 'ត្រូវការ៖ ' + guide.fields;
 heading.append(title, fields);
 const list = document.createElement('ol');
 guide.steps.forEach(step => { const li=document.createElement('li'); li.textContent=step; list.appendChild(li); });
 const note = document.createElement('p');
 note.className = 'guide-note';
 note.textContent = guide.note;
 guidePanel.append(heading,list,note);
}


// តម្លៃលក់ដែលបានកំណត់តាមបញ្ជីរបស់ម្ចាស់ ZUKI TOP UP។
// តម្លៃ និងឈ្មោះកញ្ចប់យោងតាមទំព័រហ្គេមរបស់ Daddy Topup ដែលបានពិនិត្យ។
const packageCatalog = {
  'Mobile Legends: Bang Bang': [
    ['27,864','Diamonds','$379.99'],['18,576','Diamonds','$255.99'],['11,483','Diamonds','$157.99'],['9,288','Diamonds','$127.99'],['7,727','Diamonds','$107.99'],['6,944','Diamonds','$98.99'],['6,238','Diamonds','$88.99'],['5,532','Diamonds','$78.99'],['4,480','Diamonds','$65.99'],['3,774','Diamonds','$53.99'],['2,901','Diamonds','$41.99'],['2,281','Diamonds','$32.49'],['1,842','Diamonds','$26.99'],['1,584','Diamonds','$22.99'],['1,412','Diamonds','$19.99'],['1,060','Diamonds','$15.59'],['963','Diamonds','$13.99'],['878','Diamonds','$12.79'],['706','Diamonds','$10.39'],['600','Diamonds','$8.89'],['565','Diamonds','$8.39'],['429','Diamonds','$6.49'],['257','Diamonds','$3.79'],['172','Diamonds','$2.79'],['165','Diamonds','$2.69'],['86','Diamonds','$1.37'],['55','Diamonds','$0.88']
  ],
  'Free Fire': [
    ['11,500','Diamonds','$96.99'],['5,600','Diamonds','$46.99'],['2,180','Diamonds','$19.40'],['1,060','Diamonds','$9.49'],['520','Diamonds','$4.79'],['310','Diamonds','$2.89'],['100','Diamonds','$0.99'],['25','Diamonds','$0.29']
  ],
  'PUBG Mobile': [
    ['40,500','UC','$459.99'],['32,400','UC','$365.99'],['16,200','UC','$186.99'],['8,100','UC','$92.99'],['3,850','UC','$46.99'],['1,800','UC','$23.49'],['660','UC','$9.49'],['325','UC','$4.89'],['60','UC','$0.99']
  ],
  'Honor of Kings': [
    ['8,360','Tokens','$88.99'],['4,180','Tokens','$45.49'],['2,508','Tokens','$27.49'],['1,245','Tokens','$13.99'],['830','Tokens','$9.49'],['560','Tokens','$6.49'],['400','Tokens','$4.69'],['240','Tokens','$2.89'],['16','Tokens','$0.25']
  ],
  'Genshin Impact': [
    ['8,080','Genesis Crystals','$106.00'],['3,880','Genesis Crystals','$55.00'],['2,240','Genesis Crystals','$33.00'],['1,090','Genesis Crystals','$16.50'],['330','Genesis Crystals','$5.50'],['60','Genesis Crystals','$1.10']
  ],
  'Honkai: Star Rail': [
    ['24,240','Oneiric Shards','$221.99'],['16,160','Oneiric Shards','$147.99'],['8,080','Oneiric Shards','$73.99'],['6,120','Oneiric Shards','$59.99'],['3,880','Oneiric Shards','$37.89'],['2,240','Oneiric Shards','$23.49'],['1,090','Oneiric Shards','$11.49'],['510','Oneiric Shards','$5.99'],['330','Oneiric Shards','$3.89'],['240','Oneiric Shards','$2.99'],['120','Oneiric Shards','$1.49'],['60','Oneiric Shards','$0.95']
  ],
  'Roblox': [
    ['10,000','Robux','$107.99'],['4,500','Robux','$52.99'],['2,500','Robux','$29.99'],['2,000','Robux','$24.50'],['1,500','Robux','$18.70'],['1,000','Robux','$12.50'],['500','Robux','$7.40']
  ],
  'Blood Strike': [
    ['5,800','Golds','$41.00'],['2,260','Golds','$16.50'],['1,100','Golds','$8.40'],['540','Golds','$4.20'],['320','Golds','$2.59'],['105','Golds','$0.99'],['51','Golds','$0.49']
  ],
  'Call of Duty: Mobile': [
    ['58,000','CP','$599.99'],['34,800','CP','$349.99'],['23,200','CP','$239.99'],['10,600','CP','$119.99'],['5,400','CP','$49.99'],['2,600','CP','$24.99'],['960','CP','$9.99'],['460','CP','$4.99'],['88','CP','$1.29']
  ],
  'FC Mobile': [
    ['12,000','FC Points','$104.99'],['5,750','FC Points','$52.49'],['2,200','FC Points','$20.99'],['1,070','FC Points','$10.59'],['520','FC Points','$5.39'],['100','FC Points','$0.99'],['40','FC Points','$0.49']
  ],
  'eFootball': [],
  'Delta Force': [
    ['24,300','Delta Coins','$243.99'],['16,200','Delta Coins','$162.99'],['8,100','Delta Coins','$80.99'],['3,950','Delta Coins','$40.99'],['1,980','Delta Coins','$20.99'],['1,480','Delta Coins','$16.99'],['750','Delta Coins','$8.49'],['460','Delta Coins','$5.99'],['320','Delta Coins','$4.29'],['60','Delta Coins','$0.99'],['30','Delta Coins','$0.49'],['18','Delta Coins','$0.29']
  ]
};

// Best-selling និង Pass តម្លៃដែលបានឃើញលើ Daddy Topup។
const officialPassCatalog = {
  'Mobile Legends: Bang Bang': [
    {name:'Twilight Pass',price:'$8.49'},{name:'514 Diamonds',price:'$7.59'},{name:'343 Diamonds',price:'$5.19'},
    {name:'Monthly Elite Pack',price:'$4.49'},{name:'275 Diamonds',price:'$4.19'},{name:'Weekly Pass',price:'$1.65'},
    {name:'Weekly Elite Pack',price:'$0.99'}
  ],
  'Free Fire': [
    {section:'Bundle Deals',items:[
      {name:'Weekly Lite x2',price:'$0.70'},{name:'Weekly Lite x3',price:'$1.05'},{name:'Weekly Lite x5',price:'$1.75'},
      {name:'Weekly x2',price:'$3.18'},{name:'Weekly x3',price:'$4.77'},{name:'Weekly x5',price:'$7.95'},
      {name:'Monthly x2',price:'$15.36'},{name:'Monthly x3',price:'$23.04'},{name:'Monthly x5',price:'$38.40'},
      {name:'Monthly Pass x10',price:'$76.80'},{name:'Monthly + Weekly + WeeklyLite',price:'$9.62',detail:'3 items'}
    ]},
    {section:'Best Selling',items:[
      {name:'Monthly Pass',price:'$7.68',hot:true},
      {name:'Monthly Discount $7.49',price:'$7.49',hot:true,soldOut:true},
      {name:'Monthly Discount $7.39',price:'$7.39',hot:true,soldOut:true},
      {name:'Monthly Discount $7.29',price:'$7.29',hot:true,soldOut:true,level:'Level 1'},
      {name:'Monthly Pass (Level 4+)',price:'$2.00',hot:true,level:'Level 4'},
      {name:'Weekly Pass',price:'$1.59',hot:true},
      {name:'Weekly Discount $1.49',price:'$1.49',hot:true,soldOut:true},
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
    {name:'Prime Plus (1 Month)',price:'$9.99'},{name:'Mythic Emblem Pack',price:'$4.99'},
    {name:'Weekly Mythic Emblem Value Pack',price:'$3.99'},{name:'Upgradable Firearm Materials Pack',price:'$2.99'},
    {name:'Weekly Deal Pack 2',price:'$2.99'},{name:'Prime (1 Month)',price:'$0.99'},
    {name:'Weekly Deal Pack 1',price:'$0.99'},{name:'First Purchase Pack',price:'$0.99'}
  ],
  'Honor of Kings': [
    {name:'Weekly Card Plus',price:'$3.29'},{name:'Premium Purchase Rebate Pack',price:'$1.49'},
    {name:'Weekly Card',price:'$1.10'},{name:'Double Token Lucky Bag',price:'$0.49'},
    {name:'Honor Point Value Pack',price:'$0.49'},{name:'Standard Purchase Rebate Pack',price:'$0.49'}
  ],
  'Genshin Impact': [{name:'Blessing of Welkin Moon',price:'$5.49'}],
  'Honkai: Star Rail': [
    {name:'Express Supply Pass 6',price:'$22.99'},{name:'Express Supply Pass 5',price:'$19.99'},
    {name:'Express Supply Pass 4',price:'$15.49'},{name:'Express Supply Pass 3',price:'$11.49'},
    {name:'Express Supply Pass 2',price:'$7.49'},{name:'Express Supply Pass 1',price:'$3.69'}
  ],
  'Roblox': [],
  'Blood Strike': [{name:'Ultra Skin Lucky Chest',price:'$0.49'}],
  'Call of Duty: Mobile': [],
  'FC Mobile': [
    {name:'9999 Silver',price:'$104.99'},{name:'4999 Silver',price:'$52.49'},
    {name:'1999 Silver',price:'$21.49'},{name:'999 Silver',price:'$10.59'},
    {name:'499 Silver',price:'$5.29'},{name:'99 Silver',price:'$1.09'},{name:'39 Silver',price:'$0.49'}
  ],
  'eFootball': [],
  'Delta Force': []
};

const productArtwork = {
  'Free Fire': {
    'Weekly Pass': 'https://daddytopup.com/storage/products/01KB81E6PWMQ1VSRKCEBZ27BHJ.png',
    'Weekly Lite': 'https://daddytopup.com/storage/products/01KNRF7CFVMEJPKX8JBAJEN92F.png',
    'Weekly Lite x2': 'https://daddytopup.com/storage/bundles/icons/01KKJAAX1Y1YVRSQEES73D7Y8H.png',
    'Weekly Lite x3': 'https://daddytopup.com/storage/bundles/icons/01KKJAMYHBJ2VZ9K1KEDS0BEVZ.png',
    'Weekly Lite x5': 'https://daddytopup.com/storage/bundles/icons/01KKJBRWZWA60SD15CCC60926Y.png',
    'Weekly x2': 'https://daddytopup.com/storage/bundles/icons/01KKJC8RBKYVSQTT7WXQ2P23G6.png',
    'Weekly x3': 'https://daddytopup.com/storage/bundles/icons/01KKJCBNYFXKQCPJ6QHHVD0DB5.png',
    'Weekly x5': 'https://daddytopup.com/storage/bundles/icons/01KKJCCXPVDZ0SX98WVBQ7FT3J.png',
    'Monthly Pass': 'https://daddytopup.com/storage/products/01KB81FPA144CE6NP0JCWPFRR5.png',
    'Level Up Lv 6': 'https://daddytopup.com/storage/products/01KBT61QCV2MKGDR178JBBMC9H.png'
  },
  'Mobile Legends: Bang Bang': {
    'Weekly Pass': 'https://www.daddytopup.com/storage/products/01KBA7W3QJTNT8JMGFCB1CYBX3.png',
    'Twilight Pass': 'https://www.daddytopup.com/storage/products/01KBABRXYC1C3P1XXS5AKJD8H8.png',
    '514 Diamonds': 'https://daddytopup.com/storage/products/01KBAB86PX5P2398WV299Z1AGR.png',
    '343 Diamonds': 'https://daddytopup.com/storage/products/01KBAB86PX5P2398WV299Z1AGR.png',
    '275 Diamonds': 'https://daddytopup.com/storage/products/01KBAB86PX5P2398WV299Z1AGR.png'
  },
  'PUBG Mobile': {
    'Prime Plus (1 Month)': 'https://daddytopup.com/storage/products/01KBACHGS05J3BF0NZDZHKP17C.png',
    'Weekly Mythic Emblem Value Pack': 'https://daddytopup.com/storage/products/01KF80D88APR6VF733PAH4D6BG.jpg',
    'Weekly Deal Pack 1': 'https://daddytopup.com/storage/products/01KF80B7PWRV8AVBB5E6NTVPHX.jpg',
    'Upgradable Firearm Materials Pack': 'https://daddytopup.com/storage/products/01KF80E7XS37XZMWKQB5PS0V96.jpg'
  },
  'Honor of Kings': {
    'Weekly Card Plus': 'https://www.daddytopup.com/storage/products/01KBT78XEK26915X9CCTVZ41DG.png',
    'Weekly Card': 'https://www.daddytopup.com/storage/products/01KBT78BM2W675RX0CMRZS26P0.png'
  },
  'Genshin Impact': {
    'Blessing of Welkin Moon': 'https://daddytopup.com/storage/products/01KBP6FAZZSTWQGQ4A5FFJZHV9.png'
  },
  'Honkai: Star Rail': {
    'Express Supply Pass 6': 'https://daddytopup.com/storage/products/01KD0JSY0BEZ0XSMA39C7VT4VB.png',
    'Express Supply Pass 5': 'https://daddytopup.com/storage/products/01KD0JSY0BEZ0XSMA39C7VT4VB.png',
    'Express Supply Pass 4': 'https://daddytopup.com/storage/products/01KD0JSY0BEZ0XSMA39C7VT4VB.png',
    'Express Supply Pass 3': 'https://daddytopup.com/storage/products/01KD0JSY0BEZ0XSMA39C7VT4VB.png',
    'Express Supply Pass 2': 'https://daddytopup.com/storage/products/01KD0JSY0BEZ0XSMA39C7VT4VB.png',
    'Express Supply Pass 1': 'https://daddytopup.com/storage/products/01KD0JSY0BEZ0XSMA39C7VT4VB.png'
  },
  'Blood Strike': {
    'Ultra Skin Lucky Chest': 'https://daddytopup.com/storage/products/01KBCCFA5BMP6RFCSCRHNX683X.png'
  },
  'FC Mobile': {
    '9999 Silver': 'https://daddytopup.com/storage/products/01KD7V0EK25BH7ZME8T1J77PH5.png',
    '4999 Silver': 'https://daddytopup.com/storage/products/01KD7V0EK25BH7ZME8T1J77PH5.png',
    '1999 Silver': 'https://daddytopup.com/storage/products/01KD7V0EK25BH7ZME8T1J77PH5.png',
    '999 Silver': 'https://daddytopup.com/storage/products/01KD7V0EK25BH7ZME8T1J77PH5.png',
    '499 Silver': 'https://daddytopup.com/storage/products/01KD7V0EK25BH7ZME8T1J77PH5.png',
    '99 Silver': 'https://daddytopup.com/storage/products/01KD7V0EK25BH7ZME8T1J77PH5.png',
    '39 Silver': 'https://daddytopup.com/storage/products/01KD7V0EK25BH7ZME8T1J77PH5.png'
  }
};

const packageArtwork = {
  'Mobile Legends: Bang Bang': 'https://daddytopup.com/storage/products/01KBAB86PX5P2398WV299Z1AGR.png',
  'Free Fire': 'https://daddytopup.com/storage/products/01KB83DJCDZZQMDY461KFJKFJF.png',
  'PUBG Mobile': 'https://daddytopup.com/storage/products/01KCJX9RTSWMT2YXNR64VJA7KA.png',
  'Honor of Kings': 'https://daddytopup.com/storage/products/01KBAFAZX3X9RHJGPQKCMPP5FC.png',
  'Genshin Impact': 'https://daddytopup.com/storage/products/01KBP8BY2HH14WRQXHXN47BRX3.png',
  'Honkai: Star Rail': 'https://daddytopup.com/storage/products/01KD0MDJY5Y6AJSGCFVHE6JNTV.png',
  'Blood Strike': 'https://daddytopup.com/storage/products/01KBCG97CN2JP8SY6Q0EV0CRQJ.png',
  'Call of Duty: Mobile': 'https://daddytopup.com/storage/products/01KD7BYFYG5XK6ZGBF0GWSDZZ8.png',
  'FC Mobile': 'https://daddytopup.com/storage/products/01KD7VFFHX52JYT55CVYYJ5C9D.png',
  'Delta Force': 'https://daddytopup.com/storage/products/01KBXYJR8D19CT1A5KYXDE0YV4.png'
};

function addProductArtwork(item, game, offerName) {
  item.classList.add('has-product-art');
  const art = document.createElement('img');
  art.className = 'product-art-image';
  art.alt = offerName + ' artwork';
  art.loading = 'lazy';
  const gameArt = productArtwork[game] || {};
  const exactArt = gameArt[offerName] || (game === 'Free Fire' && /weekly lite/i.test(offerName) ? gameArt['Weekly Lite'] : null) || (/weekly/i.test(offerName) ? gameArt.weekly : null);
  if (!exactArt) return; // កុំយករូប Cover ហ្គេមមកបន្លំជារូបផលិតផល
  art.src = exactArt;
  item.appendChild(art);
}

function addPackageArtwork(item, game) {
  const src = packageArtwork[game];
  if (!src) return;
  const art = document.createElement('img');
  art.className = 'package-art-image';
  art.alt = game + ' currency artwork';
  art.loading = 'lazy';
  art.src = src;
  item.appendChild(art);
}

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
    addPackageArtwork(button, game);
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
        addProductArtwork(item, card.dataset.game, offer.name);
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
    passNote.textContent = 'FREE FIRE KH / MY / SG · Bundle Deals និង Best Selling តាមទំព័រ DaddyTopup ដែលបានពិនិត្យ។ តម្លៃអាចប្រែប្រួលតាមពេលវេលា។';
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
      addProductArtwork(item, card.dataset.game, typeof offer === 'string' ? offer : offer.name);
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
  renderGameGuide(card);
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

const gameSearch = document.getElementById('gameSearch');
const gameCount = document.getElementById('gameCount');
if (gameSearch) gameSearch.addEventListener('input', () => {
  const query = gameSearch.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const text = (card.dataset.game + ' ' + card.dataset.short + ' ' + card.dataset.currency).toLowerCase();
    const match = text.includes(query);
    card.hidden = !match;
    if (match) visible++;
  });
  if (gameCount) gameCount.textContent = visible;
});

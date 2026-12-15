const packs = [...document.querySelectorAll('.pack')];
const summaryPack = document.getElementById('summaryPack');
const summaryPrice = document.getElementById('summaryPrice');
let selected = packs[0];
packs.forEach(pack => pack.addEventListener('click', () => {
  packs.forEach(p => p.classList.remove('selected'));
  pack.classList.add('selected'); selected = pack;
  summaryPack.textContent = pack.dataset.pack;
  summaryPrice.textContent = pack.dataset.price;
}));
document.getElementById('orderBtn').addEventListener('click', () => {
  const player = document.getElementById('playerId').value.trim();
  const zone = document.getElementById('zoneId').value.trim();
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const result = document.getElementById('result');
  if (!player || !zone) {
    result.textContent = 'សូមបញ្ចូល Player ID និង Zone ID ជាមុនសិន។';
    result.style.color = '#ffbd80'; return;
  }
  result.textContent = `គំរូការបញ្ជាទិញ៖ ${selected.dataset.pack} • Player ID ${player} (${zone}) • ${payment}។ មិនទាន់មានការទូទាត់ពិតទេ។`;
  result.style.color = '#f2d28a';
});
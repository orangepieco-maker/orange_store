const STORAGE_KEY = 'fridge-table-ingredients-v2';
const RECIPES = [
  { name:'계란 볶음밥', emoji:'🍳', subtitle:'간단하고 든든한 한 그릇', time:12, level:'쉬워요', main:['밥','계란','대파'], needs:['간장'], steps:['대파를 송송 썰고 계란은 가볍게 풀어 주세요.','팬에 기름을 두르고 대파를 볶다가 계란을 넣어 스크램블해요.','밥을 넣어 고루 볶고 간장으로 간을 맞춰 마무리해요.'], tip:'찬밥을 사용하면 밥알이 고슬고슬하게 볶아져요.' },
  { name:'두부조림', emoji:'🍲', subtitle:'밥 한 공기 부르는 짭조름한 반찬', time:18, level:'쉬워요', main:['두부','대파'], needs:['간장','고춧가루'], steps:['두부를 도톰하게 썰어 키친타월로 물기를 닦아요.','팬에 두부를 앞뒤로 노릇하게 굽고 간장, 물, 고춧가루를 넣어요.','양념이 자작해질 때까지 끓인 뒤 송송 썬 대파를 올려요.'], tip:'양념을 끼얹어 가며 졸이면 간이 더 잘 배어요.' },
  { name:'양파 계란덮밥', emoji:'🥚', subtitle:'달큰한 양파와 부드러운 계란의 조합', time:15, level:'쉬워요', main:['양파','계란','밥'], needs:['간장'], steps:['양파를 얇게 채 썰고 계란을 풀어 둬요.','팬에 양파를 볶다가 간장과 물을 조금 넣고 부드럽게 익혀요.','계란물을 둘러 반쯤 익으면 밥 위에 올려 완성해요.'], tip:'계란을 너무 오래 익히지 않으면 촉촉해요.' },
  { name:'참치 김치볶음밥', emoji:'🍚', subtitle:'익숙한 재료로 빠르게 만드는 별미', time:13, level:'쉬워요', main:['김치','참치','밥'], needs:['대파'], steps:['김치를 잘게 썰고 참치는 기름을 살짝 빼요.','팬에 김치를 볶다가 참치를 넣고 함께 볶아요.','밥을 넣고 고루 볶은 뒤 대파를 올려 마무리해요.'], tip:'김치 국물을 한 숟갈 넣으면 감칠맛이 살아나요.' },
  { name:'감자 양파전', emoji:'🥔', subtitle:'겉은 바삭하고 속은 포슬포슬', time:20, level:'보통', main:['감자','양파'], needs:['부침가루'], steps:['감자를 강판에 갈고 양파는 얇게 채 썰어요.','감자와 양파에 부침가루와 소금을 조금 넣어 섞어요.','달군 팬에 얇게 펴서 앞뒤로 노릇하게 부쳐요.'], tip:'반죽을 얇게 부치면 가장자리가 더 바삭해요.' },
  { name:'마늘 간장 달걀밥', emoji:'🍳', subtitle:'재료 몇 가지로 완성하는 초간단 한 끼', time:8, level:'아주 쉬워요', main:['계란','밥','마늘'], needs:['간장'], steps:['따뜻한 밥에 간장과 버터 또는 식용유를 조금 넣어요.','계란 프라이를 취향에 맞게 부쳐 밥 위에 올려요.','다진 마늘을 살짝 볶아 곁들이고 잘 비벼 먹어요.'], tip:'김가루나 참기름이 있으면 함께 곁들여 보세요.' },
  { name:'애호박 두부볶음', emoji:'🥘', subtitle:'담백하고 부드러운 채소 반찬', time:15, level:'쉬워요', main:['애호박','두부','대파'], needs:['간장'], steps:['애호박은 반달 모양으로 썰고 두부는 한입 크기로 잘라요.','팬에 애호박을 볶다가 두부를 넣고 부서지지 않게 섞어요.','간장으로 간을 맞추고 대파를 넣어 한 번 더 볶아요.'], tip:'두부 물기를 빼면 볶을 때 모양이 잘 유지돼요.' },
  { name:'햄 채소 볶음밥', emoji:'🥕', subtitle:'남은 채소를 알뜰하게 비우는 메뉴', time:15, level:'쉬워요', main:['밥','햄','당근','양파'], needs:['계란'], steps:['햄과 냉장고 채소를 작은 크기로 썰어요.','팬에 단단한 채소부터 볶고 햄과 나머지 재료를 넣어요.','밥을 넣어 볶고 소금, 후추로 간한 뒤 계란 프라이를 얹어요.'], tip:'재료를 비슷한 크기로 자르면 고르게 익어요.' },
  { name:'참치마요 덮밥', emoji:'🐟', subtitle:'불 없이도 간단하게 차리는 한 그릇', time:7, level:'아주 쉬워요', main:['참치','밥'], needs:['마요네즈','김'], steps:['참치의 기름을 빼고 마요네즈와 간장을 조금 섞어요.','따뜻한 밥 위에 참치마요를 올려요.','김가루나 잘게 부순 김을 뿌려 마무리해요.'], tip:'후추를 톡톡 뿌리면 느끼함이 덜해요.' },
  { name:'토마토 계란볶음', emoji:'🍅', subtitle:'새콤달콤 부드러운 중국식 가정 요리', time:12, level:'쉬워요', main:['토마토','계란'], needs:['대파'], steps:['토마토는 한입 크기로 자르고 계란은 풀어 둬요.','팬에서 계란을 부드럽게 익혀 잠시 덜어 둬요.','토마토를 볶아 즙이 나오면 계란을 넣고 소금으로 간해요.'], tip:'설탕을 아주 조금 더하면 토마토의 신맛이 부드러워져요.' },
  { name:'대파 계란국', emoji:'🥣', subtitle:'속을 편안하게 데워주는 따뜻한 국', time:10, level:'아주 쉬워요', main:['계란','대파'], needs:['간장'], steps:['냄비에 물을 끓이고 간장과 소금으로 간을 해요.','계란을 풀어 끓는 물에 천천히 둘러 넣어요.','계란이 익으면 대파를 넣고 한소끔 끓여요.'], tip:'계란물을 넣은 뒤 바로 젓지 않으면 몽글몽글해요.' },
  { name:'두부 된장찌개', emoji:'🍲', subtitle:'냉장고 채소를 더해 끓이는 집밥 국물', time:20, level:'보통', main:['두부','애호박','양파'], needs:['된장','대파'], steps:['냄비에 물을 붓고 된장을 풀어 끓여요.','양파와 애호박을 넣고 익을 때까지 끓여요.','두부와 대파를 넣고 5분 더 끓여 완성해요.'], tip:'멸치 육수나 다시마가 있으면 국물이 더 깊어져요.' }
];

const listEl = document.querySelector('#ingredientList');
const input = document.querySelector('#ingredientInput');
const empty = document.querySelector('#emptyState');
const results = document.querySelector('#recipeResults');
const shuffle = document.querySelector('#shuffleButton');
const toast = document.querySelector('#toast');
const normalize = value => String(value).trim().toLocaleLowerCase('ko-KR').replace(/\s+/g, '');
let ingredients = loadIngredients();

function loadIngredients() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem('fridge-table-ingredients-v1') || '[]');
    return Array.isArray(saved) ? saved.filter(x => typeof x === 'string').slice(0, 40) : [];
  } catch { return []; }
}
function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ingredients)); } catch { showToast('저장 공간을 사용할 수 없어요.'); } }
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function renderIngredients() {
  listEl.replaceChildren();
  ingredients.forEach((name, index) => {
    const tag = document.createElement('span'); tag.className = 'ingredient-tag';
    const label = document.createElement('span'); label.textContent = name;
    const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = '×'; remove.setAttribute('aria-label', `${name} 삭제`); remove.dataset.index = index;
    tag.append(label, remove); listEl.append(tag);
  });
}
function addIngredient(value) {
  const name = value.trim().replace(/[,，、]+$/, '').trim();
  if (!name) return;
  if (ingredients.some(item => normalize(item) === normalize(name))) { showToast('이미 추가한 재료예요.'); return; }
  if (ingredients.length >= 40) { showToast('재료는 최대 40개까지 담을 수 있어요.'); return; }
  ingredients.push(name); save(); renderIngredients(); input.value = ''; input.focus();
}
document.querySelector('#ingredientForm').addEventListener('submit', event => { event.preventDefault(); addIngredient(input.value); });
document.querySelectorAll('.quick-chip').forEach(button => button.addEventListener('click', () => addIngredient(button.dataset.ingredient)));
listEl.addEventListener('click', event => {
  const button = event.target.closest('button[data-index]'); if (!button) return;
  ingredients.splice(Number(button.dataset.index), 1); save(); renderIngredients();
});
function getMatches() {
  const pantry = ['소금','후추','식용유','간장','물'];
  const owned = [...ingredients, ...pantry].map(normalize);
  return RECIPES.map(recipe => {
    const hits = recipe.main.filter(item => owned.some(own => own.includes(normalize(item)) || normalize(item).includes(own)));
    const required = recipe.main.length;
    return { ...recipe, hits, score: hits.length / required };
  }).filter(recipe => recipe.hits.length > 0)
    .sort((a,b) => b.score - a.score || b.hits.length - a.hits.length || a.time - b.time);
}
function recommend() {
  if (!ingredients.length) { showToast('재료를 하나 이상 추가해 주세요.'); input.focus(); return; }
  const matches = getMatches();
  if (!matches.length) { showToast('아직 어울리는 메뉴가 없어요. 계란, 두부, 양파를 추가해 보세요.'); return; }
  const topScore = matches[0].score;
  const pool = matches.filter(recipe => recipe.score >= Math.min(.34, topScore - .2));
  const shuffled = [...pool].sort(() => Math.random() - .5);
  renderRecipes(shuffled.slice(0, 3));
  empty.hidden = true; shuffle.hidden = false;
  document.querySelector('#resultsPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function renderRecipes(recipes) {
  results.replaceChildren();
  for (const [index, recipe] of recipes.entries()) {
    const missing = recipe.main.filter(item => !recipe.hits.includes(item)).concat(recipe.needs.filter(item => !ingredients.some(own => normalize(own).includes(normalize(item)) || normalize(item).includes(normalize(own))) && !['간장','소금','후추','식용유','물'].includes(item));
    const article = document.createElement('article'); article.className = 'recipe-card'; article.style.animationDelay = `${index * 80}ms`;
    const title = escapeHtml(recipe.name), subtitle = escapeHtml(recipe.subtitle);
    const ingredientTags = [...recipe.main, ...recipe.needs].map(item => `<span class="${recipe.hits.includes(item) ? 'have' : ''}">${recipe.hits.includes(item) ? '✓ ' : ''}${escapeHtml(item)}</span>`).join('');
    article.innerHTML = `<div class="recipe-top"><div class="recipe-title-wrap"><span class="recipe-emoji" aria-hidden="true">${recipe.emoji}</span><div><h3 class="recipe-title">${title}</h3><p class="recipe-subtitle">${subtitle}</p></div></div><span class="recipe-score">재료 ${Math.round(recipe.score * 100)}% 보유</span></div><div class="recipe-meta"><span>◷ ${recipe.time}분</span><span>✦ ${escapeHtml(recipe.level)}</span></div><h4>필요한 재료</h4><div class="recipe-ingredients">${ingredientTags}</div><ol class="steps">${recipe.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>${missing.length ? `<p class="missing-note">＋ 있으면 좋아요: ${missing.map(escapeHtml).join(', ')}</p>` : ''}<p class="cook-tip">💡 ${escapeHtml(recipe.tip)}</p>`;
    results.append(article);
  }
}
document.querySelector('#recommendButton').addEventListener('click', recommend);
shuffle.addEventListener('click', recommend);
let toastTimer;
function showToast(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2300); }
renderIngredients();

let installPrompt;
const installButton = document.querySelector('#installButton');
window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installPrompt = event; installButton.hidden = false; });
installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; installButton.hidden = true;
});
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
function updateOnline() { document.querySelector('#offlinePill').hidden = navigator.onLine; }
window.addEventListener('online', updateOnline); window.addEventListener('offline', updateOnline); updateOnline();

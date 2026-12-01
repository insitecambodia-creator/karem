(() => {
  'use strict';

  /* ---------- Language ---------- */
  // The French (/fr/) and Chinese (/zh/) pages set <html lang="fr"|"zh">. Category and
  // flavour names stay in English in the data below; translated pages show them through
  // these maps.
  const htmlLang = (document.documentElement.lang || '').toLowerCase();
  const isFrench = htmlLang.startsWith('fr');
  const isChinese = htmlLang.startsWith('zh');

  const FR_CATEGORIES = {
    'Classic Ice Cream': 'Glaces classiques',
    'Asian Collection': 'Collection asiatique',
    'Fruit Sorbets': 'Sorbets aux fruits',
    'Special Collection': 'Collection spéciale'
  };

  const FR_FLAVOURS = {
    'Vanilla': 'Vanille', 'Chocolate': 'Chocolat', 'Chocolate Chips': 'Pépites de chocolat',
    'Chocolate Extreme': 'Chocolat extrême', 'White Chocolate': 'Chocolat blanc', 'Coffee': 'Café',
    'Caramel': 'Caramel', 'Salted Butter Caramel': 'Caramel au beurre salé', 'Hazelnut': 'Noisette',
    'Pistachio': 'Pistache', 'Rum Raisin': 'Rhum raisin', 'Tiramisu': 'Tiramisu', 'Speculoos': 'Spéculoos',
    'Baileys': 'Baileys', 'Wild Berries': 'Fruits des bois', 'Vanilla Brownies': 'Vanille brownies',
    'Vanilla Cookies': 'Vanille cookies', 'Cinnamon': 'Cannelle',
    'Matcha Green Tea': 'Thé vert matcha', 'Green Tea': 'Thé vert', 'Black Sesame': 'Sésame noir',
    'Pandan Leaves': 'Feuilles de pandan', 'Taro': 'Taro', 'Durian': 'Durian', 'Jackfruit': 'Jacquier',
    'Ginger': 'Gingembre', 'Ginger Lemongrass': 'Gingembre citronnelle', 'Honey (Mondolkiri)': 'Miel (Mondolkiri)',
    'Pepper Kampot': 'Poivre de Kampot', 'Chocolate Extreme Pepper': 'Chocolat extrême au poivre',
    'Wasabi': 'Wasabi', 'Romdeng Lemongrass': 'Romdeng citronnelle',
    'Mango': 'Mangue', 'Mango Passion': 'Mangue passion', 'Passion': 'Passion', 'Pineapple': 'Ananas',
    'Strawberry': 'Fraise', 'Raspberry': 'Framboise', 'Blueberry': 'Myrtille', 'Orange': 'Orange',
    'Pear': 'Poire', 'Melon': 'Melon', 'Coconut': 'Coco', 'Coconut Chili': 'Coco piment',
    'Coconut Ginger': 'Coco gingembre', 'Lime': 'Citron vert', 'Lime Basil': 'Citron vert basilic',
    'Lime Kampot Pepper': 'Citron vert poivre de Kampot', 'Lychee': 'Litchi', 'Longan': 'Longane',
    'Soursop': 'Corossol', 'Red Dragon Fruit': 'Fruit du dragon rouge', 'Strawberry Basil': 'Fraise basilic',
    'Almond Milk': 'Lait d’amande', 'Banana': 'Banane', 'Banana Caramelised Peanuts': 'Banane cacahuètes caramélisées',
    'Mint Chocolate Chips': 'Menthe pépites de chocolat', 'Yoghurt Lime': 'Yaourt citron vert'
  };

  const ZH_CATEGORIES = {
    'Classic Ice Cream': '经典冰淇淋',
    'Asian Collection': '亚洲风味系列',
    'Fruit Sorbets': '水果雪芭',
    'Special Collection': '特色系列'
  };

  const ZH_FLAVOURS = {
    'Vanilla': '香草', 'Chocolate': '巧克力', 'Chocolate Chips': '巧克力脆片',
    'Chocolate Extreme': '浓情巧克力', 'White Chocolate': '白巧克力', 'Coffee': '咖啡',
    'Caramel': '焦糖', 'Salted Butter Caramel': '咸黄油焦糖', 'Hazelnut': '榛子',
    'Pistachio': '开心果', 'Rum Raisin': '朗姆葡萄干', 'Tiramisu': '提拉米苏', 'Speculoos': '比利时香料饼干',
    'Baileys': '百利甜酒', 'Wild Berries': '野莓', 'Vanilla Brownies': '香草布朗尼',
    'Vanilla Cookies': '香草曲奇', 'Cinnamon': '肉桂',
    'Matcha Green Tea': '抹茶绿茶', 'Green Tea': '绿茶', 'Black Sesame': '黑芝麻',
    'Pandan Leaves': '班兰叶', 'Taro': '芋头', 'Durian': '榴莲', 'Jackfruit': '菠萝蜜',
    'Ginger': '姜', 'Ginger Lemongrass': '姜香茅草', 'Honey (Mondolkiri)': '蜂蜜（蒙多基里）',
    'Pepper Kampot': '贡布胡椒', 'Chocolate Extreme Pepper': '浓情巧克力胡椒',
    'Wasabi': '芥末', 'Romdeng Lemongrass': '柬式香茅',
    'Mango': '芒果', 'Mango Passion': '芒果百香果', 'Passion': '百香果', 'Pineapple': '菠萝',
    'Strawberry': '草莓', 'Raspberry': '覆盆子', 'Blueberry': '蓝莓', 'Orange': '橙子',
    'Pear': '梨', 'Melon': '哈密瓜', 'Coconut': '椰子', 'Coconut Chili': '椰子辣椒',
    'Coconut Ginger': '椰子姜', 'Lime': '青柠', 'Lime Basil': '青柠罗勒',
    'Lime Kampot Pepper': '青柠贡布胡椒', 'Lychee': '荔枝', 'Longan': '龙眼',
    'Soursop': '刺果番荔枝', 'Red Dragon Fruit': '红火龙果', 'Strawberry Basil': '草莓罗勒',
    'Almond Milk': '杏仁奶', 'Banana': '香蕉', 'Banana Caramelised Peanuts': '香蕉焦糖花生',
    'Mint Chocolate Chips': '薄荷巧克力脆片', 'Yoghurt Lime': '酸奶青柠'
  };

  const t = isFrench ? {
    category: name => FR_CATEGORIES[name] || name,
    flavour: name => FR_FLAVOURS[name] || name,
    count: (n, cat) => `${cat}\u00A0: ${n} parfums`,
    sending: 'Envoi…',
    success: 'Merci\u00A0! Nous revenons vers vous très vite.',
    error: 'Une erreur s’est produite. Réessayez ou écrivez à karemcambodia@gmail.com.'
  } : isChinese ? {
    category: name => ZH_CATEGORIES[name] || name,
    flavour: name => ZH_FLAVOURS[name] || name,
    count: (n, cat) => `${cat}：共 ${n} 种口味`,
    sending: '发送中…',
    success: '谢谢！我们会尽快与您联系。',
    error: '出现错误，请重试，或发送邮件至 karemcambodia@gmail.com。'
  } : {
    category: name => name,
    flavour: name => name,
    count: (n, cat) => `${n} flavours in ${cat}`,
    sending: 'Sending…',
    success: 'Thanks! We’ll be in touch shortly.',
    error: 'Something went wrong. Please try again or email karemcambodia@gmail.com.'
  };

  /* ---------- Flavour categories ---------- */
  const categories = [
    { name: 'Classic Ice Cream', flavours: ['Vanilla', 'Chocolate', 'Chocolate Chips', 'Chocolate Extreme', 'White Chocolate', 'Coffee', 'Caramel', 'Salted Butter Caramel', 'Hazelnut', 'Pistachio', 'Rum Raisin', 'Tiramisu', 'Speculoos', 'Baileys', 'Wild Berries', 'Vanilla Brownies', 'Vanilla Cookies', 'Cinnamon'] },
    { name: 'Asian Collection', flavours: ['Matcha Green Tea', 'Green Tea', 'Black Sesame', 'Pandan Leaves', 'Taro', 'Durian', 'Jackfruit', 'Ginger', 'Ginger Lemongrass', 'Honey (Mondolkiri)', 'Pepper Kampot', 'Chocolate Extreme Pepper', 'Wasabi', 'Romdeng Lemongrass'] },
    { name: 'Fruit Sorbets', flavours: ['Mango', 'Mango Passion', 'Passion', 'Pineapple', 'Strawberry', 'Raspberry', 'Blueberry', 'Orange', 'Pear', 'Melon', 'Coconut', 'Coconut Chili', 'Coconut Ginger', 'Lime', 'Lime Basil', 'Lime Kampot Pepper', 'Lychee', 'Longan', 'Soursop', 'Red Dragon Fruit', 'Strawberry Basil'] },
    { name: 'Special Collection', flavours: ['Almond Milk', 'Banana', 'Banana Caramelised Peanuts', 'Mint Chocolate Chips', 'Yoghurt Lime'] }
  ];

  const tabsEl = document.getElementById('category-tabs');
  const listEl = document.getElementById('flavour-list');
  const countEl = document.getElementById('flavour-count');
  let activeCategory = categories[0].name;

  function renderTabs() {
    tabsEl.innerHTML = categories.map(cat => `
      <button type="button" role="tab" aria-selected="${cat.name === activeCategory}"
        class="${cat.name === activeCategory ? 'is-active' : ''}" data-cat="${cat.name}">
        ${t.category(cat.name)}
      </button>
    `).join('');
  }

  function renderList() {
    const active = categories.find(c => c.name === activeCategory) || categories[0];
    countEl.textContent = t.count(active.flavours.length, t.category(active.name));
    listEl.innerHTML = active.flavours.map(name => `
      <div class="flavour-list__item"><span class="dot"></span>${t.flavour(name)}</div>
    `).join('');
  }

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cat]');
    if (!btn) return;
    activeCategory = btn.getAttribute('data-cat');
    renderTabs();
    renderList();
  });

  renderTabs();
  renderList();

  /* ---------- Signup form ---------- */
  const N8N_WEBHOOK_URL = 'https://n8n.srv873866.hstgr.cloud/webhook/67081b87-3812-47b4-81c4-0c53bf660b8e';

  const signupForm = document.getElementById('signup-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = signupForm.querySelector('.form-submit');

  function setStatus(message, kind) {
    formStatus.textContent = message;
    formStatus.classList.remove('is-success', 'is-error');
    if (kind) formStatus.classList.add(kind);
  }

  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!signupForm.checkValidity()) {
      signupForm.reportValidity();
      return;
    }

    const data = Object.fromEntries(new FormData(signupForm).entries());

    submitBtn.disabled = true;
    setStatus(t.sending, null);

    try {
      const res = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const bodyText = await res.text().catch(() => '');
        console.error('Karem signup webhook responded with an error:', res.status, bodyText);
        throw new Error('http-status');
      }
      signupForm.reset();
      setStatus(t.success, 'is-success');
    } catch (err) {
      // A TypeError here means fetch never got an HTTP response at all —
      // almost always a CORS block or DNS/network failure, not a workflow error.
      console.error('Karem signup form submission failed:', err);
      setStatus(t.error, 'is-error');
    } finally {
      submitBtn.disabled = false;
    }
  });

  /* ---------- Scroll reveal ---------- */
  const STAGGER_STEP_MS = 70;
  const STAGGER_MAX_STEPS = 5;

  document.querySelectorAll('[data-reveal-group]').forEach(group => {
    Array.from(group.children).forEach((el, i) => {
      el.classList.add('reveal-ready');
      el.style.setProperty('--reveal-delay', `${Math.min(i, STAGGER_MAX_STEPS) * STAGGER_STEP_MS}ms`);
    });
  });

  document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('reveal-ready'));

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal-ready').forEach(el => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal-ready').forEach(el => el.classList.add('is-visible'));
  }
})();

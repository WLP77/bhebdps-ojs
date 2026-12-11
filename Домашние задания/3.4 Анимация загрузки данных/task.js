const items = document.getElementById('items');
const loader = document.getElementById('loader');
const courseUrl = 'https://students.netoservices.ru/nestjs-backend/slow-get-courses';
const reserveUrl = 'https://open.er-api.com/v6/latest/RUB';
const storageKey = 'currencyRates';

function renderCurrencies(currencies) {
  items.innerHTML = '';

  Object.values(currencies).forEach((currency) => {
    const item = document.createElement('div');
    item.className = 'item';

    const code = document.createElement('div');
    code.className = 'item__code';
    code.textContent = currency.CharCode;

    const value = document.createElement('div');
    value.className = 'item__value';
    value.textContent = currency.Value;

    const unit = document.createElement('div');
    unit.className = 'item__currency';
    unit.textContent = 'руб.';

    item.append(code, value, unit);
    items.append(item);
  });
}

async function getJson(url, timeoutMs) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

async function getCurrencies() {
  try {
    const data = await getJson(courseUrl, 15000);
    if (!data || !data.response || !data.response.Valute) {
      throw new Error('В ответе нет данных о валютах');
    }
    return data.response.Valute;
  } catch (error) {
    console.warn('Учебный сервер недоступен, используем резервный источник:', error);
  }

  const data = await getJson(reserveUrl, 10000);
  if (!data || data.result !== 'success' || !data.rates) {
    throw new Error('Резервный сервер не вернул курсы валют');
  }

  const currencies = {};
  const codes = ['USD', 'EUR', 'GBP', 'CNY', 'JPY', 'KZT', 'AED', 'TRY'];

  codes.forEach((code) => {
    const rate = data.rates[code];
    if (typeof rate === 'number' && rate > 0) {
      currencies[code] = {
        CharCode: code,
        Value: Number((1 / rate).toFixed(4)),
      };
    }
  });

  if (Object.keys(currencies).length === 0) {
    throw new Error('В резервном ответе нет подходящих валют');
  }

  return currencies;
}

async function loadCurrencies() {
  let hasCachedData = false;

  try {
    const cachedData = localStorage.getItem(storageKey);
    if (cachedData) {
      renderCurrencies(JSON.parse(cachedData));
      hasCachedData = true;
    }
  } catch (error) {
    console.warn('Сохраненные курсы недоступны:', error);
  }

  try {
    const currencies = await getCurrencies();
    renderCurrencies(currencies);

    try {
      localStorage.setItem(storageKey, JSON.stringify(currencies));
    } catch (error) {
      console.warn('Не удалось сохранить курсы:', error);
    }
  } catch (error) {
    console.error('Не удалось загрузить курсы:', error);
    if (!hasCachedData) {
      items.textContent = 'Не удалось загрузить курсы валют.';
    }
  } finally {
    loader.classList.remove('loader_active');
  }
}

loadCurrencies();

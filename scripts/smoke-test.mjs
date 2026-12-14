const base = process.env.BASE_URL || 'http://127.0.0.1:3000';

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function request(path, options = {}, cookie) {
  const headers = { 'content-type': 'application/json', ...(options.headers || {}) };
  if (cookie) headers.cookie = cookie;
  return fetch(base + path, { ...options, headers });
}

function cookieFrom(response) {
  const value = response.headers.get('set-cookie') || '';
  const match = value.match(/agenda_session=([^;]+)/);
  assert(match, 'O servidor não retornou o cookie de sessão.');
  return `agenda_session=${match[1]}`;
}

async function register(index) {
  const response = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      negocio_nome: `Barbearia Teste ${index}`,
      nome: `Proprietario ${index}`,
      email: `owner${index}@example.test`,
      senha: 'SenhaSegura123!',
    }),
  });
  const body = await response.json();
  assert(response.status === 201, `Cadastro ${index} falhou: ${response.status} ${JSON.stringify(body)}`);
  return { cookie: cookieFrom(response), body };
}

const publicResponse = await request('/api/public/default-slug');
assert(publicResponse.ok, 'A rota pública inicial não respondeu.');

const unauthorized = await request('/api/owner/negocio');
assert(unauthorized.status === 401, 'A rota administrativa aceitou acesso sem login.');

const tenantA = await register(1);
const tenantB = await register(2);

const businessAResponse = await request('/api/owner/negocio', {}, tenantA.cookie);
const businessBResponse = await request('/api/owner/negocio', {}, tenantB.cookie);
assert(businessAResponse.ok && businessBResponse.ok, 'Não foi possível consultar o negócio autenticado.');
const businessA = (await businessAResponse.json()).negocio;
const businessB = (await businessBResponse.json()).negocio;
assert(businessA.nome === 'Barbearia Teste 1', 'A sessão A recebeu o negócio errado.');
assert(businessB.nome === 'Barbearia Teste 2', 'A sessão B recebeu o negócio errado.');
assert(businessA.id !== businessB.id, 'As duas contas receberam o mesmo negócio.');

const createService = await request('/api/owner/servicos', {
  method: 'POST',
  body: JSON.stringify({ nome: 'Servico Exclusivo Tenant A', duracao_min: 30, preco: 50 }),
}, tenantA.cookie);
assert(createService.status === 201, 'Não foi possível criar serviço no tenant A.');
const serviceId = (await createService.json()).servico.id;

const servicesA = await request('/api/owner/servicos', {}, tenantA.cookie);
const servicesB = await request('/api/owner/servicos', {}, tenantB.cookie);
const listA = await servicesA.json();
const listB = await servicesB.json();
assert(listA.servicos.some((service) => service.id === serviceId), 'O serviço não aparece no tenant A.');
assert(!listB.servicos.some((service) => service.id === serviceId), 'Vazamento: tenant B enxergou serviço do tenant A.');

const crossTenantUpdate = await request(`/api/owner/servicos/${serviceId}`, {
  method: 'PUT',
  body: JSON.stringify({ nome: 'Tentativa de invasao' }),
}, tenantB.cookie);
assert(crossTenantUpdate.status === 404, 'Tenant B conseguiu alterar serviço do tenant A.');

const badLogin = await request('/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email: 'owner1@example.test', senha: 'senha-errada' }),
});
assert(badLogin.status === 401, 'Login com senha incorreta não foi rejeitado.');

const goodLogin = await request('/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email: 'owner1@example.test', senha: 'SenhaSegura123!' }),
});
assert(goodLogin.ok, 'Login com credenciais válidas falhou.');
const freshCookie = cookieFrom(goodLogin);

const logout = await request('/api/auth/logout', { method: 'POST' }, freshCookie);
assert(logout.ok, 'Logout falhou.');
const afterLogout = await request('/api/owner/negocio', {}, freshCookie);
assert(afterLogout.status === 401, 'A sessão continuou válida após logout.');

for (let attempt = 0; attempt < 8; attempt++) {
  await request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'owner1@example.test', senha: 'senha-incorreta' }),
  });
}
const rateLimitedLogin = await request('/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email: 'owner1@example.test', senha: 'senha-incorreta' }),
});
assert(rateLimitedLogin.status === 429, 'O limite de tentativas de login não foi aplicado.');

for (let i = 3; i <= 10; i++) await register(i);
const overLimit = await request('/api/auth/register', {
  method: 'POST',
  body: JSON.stringify({
    negocio_nome: 'Barbearia Acima do Limite',
    nome: 'Proprietario Extra',
    email: 'owner11@example.test',
    senha: 'SenhaSegura123!',
  }),
});
assert(overLimit.status === 409, 'O sistema aceitou uma 11ª barbearia.');

console.log('PASS: API pública, autenticação, autorização, isolamento entre tenants, logout e limite de 10 contas.');

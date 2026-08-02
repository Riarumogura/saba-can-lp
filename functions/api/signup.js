// LPの登録フォーム受付(Cloudflare Pages Functions)。
// 受け取ったメール+属性をBrevoの連絡先APIへ直接登録する(β告知の配信リストと一元化)。
// 必要な環境変数: BREVO_API_KEY(必須・Secret推奨) / BREVO_LIST_ID(任意・数値)

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export async function onRequestPost({ request, env }) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return json(400, { ok: false, error: 'bad-request' });
  }

  // ハニーポット: botには成功を装って何も登録しない
  if ((form.get('_gotcha') || '') !== '') return json(200, { ok: true });

  const email = String(form.get('email') || '').trim();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(400, { ok: false, error: 'invalid-email' });
  }
  if (!env.BREVO_API_KEY) return json(500, { ok: false, error: 'not-configured' });

  const attributes = { MACOS_HOPE: form.get('macos_hope') === 'yes' ? 'yes' : 'no' };
  for (const [field, attr] of [
    ['utm_source', 'UTM_SOURCE'],
    ['utm_medium', 'UTM_MEDIUM'],
    ['utm_campaign', 'UTM_CAMPAIGN'],
  ]) {
    const v = form.get(field);
    if (v) attributes[attr] = String(v).slice(0, 200);
  }

  const listId = Number(env.BREVO_LIST_ID);
  const listIds = Number.isInteger(listId) && listId > 0 ? [listId] : undefined;

  const post = (body) =>
    fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });

  try {
    let res = await post({ email, updateEnabled: true, attributes, ...(listIds ? { listIds } : {}) });
    if (res.status === 400) {
      // Brevo側に属性が未定義な場合など。登録自体を最優先し、属性なしで再試行する
      res = await post({ email, updateEnabled: true, ...(listIds ? { listIds } : {}) });
    }
    return res.ok ? json(200, { ok: true }) : json(502, { ok: false, error: 'brevo-error' });
  } catch {
    return json(502, { ok: false, error: 'network-error' });
  }
}

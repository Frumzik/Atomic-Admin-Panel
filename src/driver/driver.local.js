const k = (key) => `filters:${key}`;

export async function list(key){ return JSON.parse(localStorage.getItem(k(key))||'[]'); }
export async function create(key,payload){
  const item = { id: crypto.randomUUID?.() || String(Date.now()), ...payload };
  const next = [...await list(key), item];
  localStorage.setItem(k(key), JSON.stringify(next));
  return item;
}
export async function update(key,id,patch){
  const next = (await list(key)).map(i => i.id===id ? {...i,...patch} : i);
  localStorage.setItem(k(key), JSON.stringify(next));
  return next.find(i=>i.id===id);
}
export async function remove_(key,id){
  const next = (await list(key)).filter(i=>i.id!==id);
  localStorage.setItem(k(key), JSON.stringify(next));
  return {ok:true};
}

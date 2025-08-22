import { useEffect, useState, useCallback } from 'react';
import * as driver from '../driver/driver.local';

export default function useCollection(key){
  const [items,setItems] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    let cancelled=false;
    setLoading(true);
    driver.list(key).then(rows=>{ if(!cancelled){ setItems(rows); setLoading(false);} });
    return ()=>{ cancelled=true; };
  },[key]);

  const add    = useCallback(async(payload)=>{ const it=await driver.create(key,payload); setItems(p=>[...p,it]); },[key]);
  const patch  = useCallback(async(id,changes)=>{ const it=await driver.update(key,id,changes); setItems(p=>p.map(x=>x.id===id?it:x)); },[key]);
  const remove = useCallback(async(id)=>{ await driver.remove_(key,id); setItems(p=>p.filter(x=>x.id!==id)); },[key]);

  return { items, loading, add, patch, remove };
}

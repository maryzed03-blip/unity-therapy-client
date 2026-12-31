// Synthetic preview roles only; the authenticated backend must supply actual access.
export const accessModes=['interested','individual','group','both'];
export const portalMode=value=>accessModes.includes(value)?value:'both';
export const hasTherapy=(mode,type)=>mode==='both'||mode===type;
export const availableInterest=mode=>['individual','group'].filter(type=>!hasTherapy(mode,type));
export const visibleSessions=(mode,sessions)=>sessions.filter(s=>hasTherapy(mode,s.type));
export const referralFormUrl=type=>{if(!['individual','group'].includes(type))throw Error('Μη έγκυρο είδος θεραπείας.');const url=new URL('https://unity-therapy-secretariat-preview.vercel.app/referral.html');url.searchParams.set('source','portal');url.searchParams.set('demo','1');url.searchParams.set('type',type);return url.href;};

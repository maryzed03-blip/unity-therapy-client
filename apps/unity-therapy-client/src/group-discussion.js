// Shared UI policy. This is not a server authorization boundary.
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const active=g=>Boolean(g?.id&&g.status==='active');
const assigned=(g,u)=>active(g)&&u?.role==='therapist'&&Boolean(u.id)&&g.therapistIds?.includes(u.id);
export const canManageDiscussion=(g,u)=>assigned(g,u);
export function canReadDiscussion(g,u){return active(g)&&g.chatEnabled===true&&Boolean(u?.id)&&(assigned(g,u)||(u.role==='client'&&g.memberIds?.includes(u.id)));}
export function setDiscussionEnabled(g,u,enabled){if(!canManageDiscussion(g,u)||typeof enabled!=='boolean')throw Error('Μόνο ο υπεύθυνος θεραπευτής μπορεί να αλλάξει τη ρύθμιση.');g.chatEnabled=enabled;return g;}
export function appendPreviewMessage(store,g,u,text,id,now=new Date().toISOString()){
 const body=String(text??'').trim();
 if(!canReadDiscussion(g,u)||!body||body.length>4000||!id)throw Error('Η συζήτηση δεν είναι διαθέσιμη ή το μήνυμα δεν είναι έγκυρο.');
 const rows=store.get(g.id)||[];if(rows.some(m=>m.id===id))return rows.find(m=>m.id===id);
 const msg={id,groupId:g.id,authorId:u.id,authorName:u.name,text:body,at:now};store.set(g.id,[...rows,msg]);return msg;
}
export function discussionHTML(g,u,messages=[],{preview=true}={}){
 if(!canReadDiscussion(g,u))return '';
 const mine=m=>m.authorId===u.id;
 const thread=messages.filter(m=>m.groupId===g.id).map(m=>'<article class="'+(mine(m)?'own':'peer')+'"><small>'+esc(mine(m)?'Εγώ':m.authorName)+'</small><p>'+esc(m.text)+'</p><small>'+esc(m.at?.slice(11,16))+'</small></article>').join('')||'<p class="unity-discussion-empty">Δεν έχουν καταχωριστεί μηνύματα.</p>';
 return '<section class="unity-discussion" aria-label="Ομαδική συζήτηση"><header><div><strong>'+esc(g.name)+'</strong><small>Ομαδική συζήτηση</small></div><button type="button" aria-label="Κλείσιμο συζήτησης" data-discussion-close>×</button></header><div class="unity-discussion-thread" role="log" aria-live="polite">'+thread+'</div><form data-form="group-discussion" data-id="'+esc(g.id)+'"><textarea name="message" rows="2" required maxlength="4000" aria-label="Μήνυμα" placeholder="Γράψε μήνυμα…"></textarea><button type="submit">'+(preview?'Δοκιμή':'Αποστολή')+'</button></form>'+(preview?'<p class="unity-discussion-note">Τοπική προεπισκόπηση. Δεν διαβιβάζονται μηνύματα ή ρυθμίσεις.</p>':'')+'</section>';
}

(function () {
  'use strict';
  const $=id=>document.getElementById(id), sections=['overview','weekend','drivers','players','content','settings','records'];
  const connected=new URLSearchParams(location.search).get('backend')==='emulator';
  let verified=false;
  if(connected){$('admin-role').parentElement.firstChild.textContent='Verified local access';$('admin-role').parentElement.querySelector('small').textContent='Derived from the signed-in account; the selector grants no permissions.';$('admin-role').querySelector('[value=admin]').textContent='Administrator verified';document.querySelector('.admin-preview-note').textContent='Local Admin test: save/reload the fictional results draft. Validation and isolated example publication are available through review. Other operational tools remain disabled.';$('admin-role').disabled=true;$('admin-role').value='signedout';window.BTCCAdminReady=new Promise((resolve,reject)=>{window.BTCC2027Connection.then(connection=>{connection.session.subscribe(state=>{verified=state.status==='ready'&&state.user?.admin===true;$('admin-role').value=verified?'admin':state.user?'player':'signedout';render();window.dispatchEvent(new CustomEvent('btcc:admin-access',{detail:{allowed:verified}}));if(verified)resolve(connection);});}).catch(reject);});}
  function render(){const allowed=connected?verified:$('admin-role').value==='admin',requested=location.hash.slice(1)||'overview',section=sections.includes(requested)?requested:'overview';$('admin-workspace').hidden=!allowed;$('admin-access-message').hidden=allowed;
    $('admin-access-title').textContent=$('admin-role').value==='signedout'?'Sign in is required for Admin.':'This player account has no Admin access.';
    $('admin-access-description').textContent=connected?'Sign in with the dedicated local administrator test account. The server verifies administrator permissions for every draft request.':'This simulates the live access screen only. Real administrator permissions must be verified on the server; the preview selector grants no account access.';
    for(const id of sections)$(`admin-${id}`).hidden=id!==section;
    document.querySelectorAll('[data-section]').forEach(link=>{if(link.dataset.section===section)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
  }
  function eventNote(){$('admin-event-note').textContent=$('admin-event').value==='thruxton'?'Example: entries locked; results entry and scoring review are next.':'Example: next-event preparation. No submissions are open or changed by this selector.';}
  $('admin-role').addEventListener('change',render);window.addEventListener('hashchange',render);$('admin-event').addEventListener('change',eventNote);
  $('admin-review').addEventListener('click',()=>{if($('admin-role').value!=='admin')return;if(connected){window.dispatchEvent(new Event('btcc:publication-review'));return;}$('admin-review-context').textContent=`2027 · ${$('admin-event').selectedOptions[0].textContent}`;$('admin-review-dialog').showModal();});
  $('admin-review-close').addEventListener('click',()=>$('admin-review-dialog').close());$('admin-review-dialog').addEventListener('close',()=>$('admin-review').focus());
  render();eventNote();
})();

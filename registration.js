(() => {
  if(window.xiaobuTourPractice || !SB_OFFICIAL_SITE) return;

  const dialog=$('registrationWelcome');
  const entry=$('join-account-entry');
  const form=$('join-account-form');
  const email=$('join-email');
  const password=$('join-password');
  const toggle=$('join-password-toggle');
  const submit=$('join-submit');
  const switchButton=$('join-change-mode');
  const forgot=$('join-forgot');
  const guest=$('join-guest');
  const status=$('join-auth-status');
  const result=$('join-result');
  let mode='register';

  function showPassword(show) {
    password.type=show?'text':'password';
    toggle.textContent=show?'隐藏':'显示';
    toggle.setAttribute('aria-label',show?'隐藏密码':'显示密码');
  }

  function setError(input,message) {
    const error=$(input.id+'-error');
    error.textContent=message;
    error.hidden=!message;
    if(message) input.setAttribute('aria-invalid','true');
    else input.removeAttribute('aria-invalid');
  }

  function setStatus(message,error=false) {
    status.textContent=message;
    status.hidden=!message;
    status.toggleAttribute('data-error',error);
  }

  function setBusy(busy) {
    if(busy) entry.setAttribute('aria-busy','true');
    else entry.removeAttribute('aria-busy');
    for(const button of [submit,switchButton,forgot,guest]) button.disabled=busy;
    email.readOnly=busy;
    password.readOnly=busy;
  }

  function showForm(nextMode) {
    mode=nextMode;
    const registering=mode==='register';
    const heading=$('join-page-title');
    heading.textContent=registering?'创建账号':'登录小步';
    $('join-page-intro').textContent=registering?'用邮箱注册，完成邮箱验证后就能登录。':'使用已验证的邮箱和密码登录。';
    $('join-mode-hint').textContent=registering?'已有账号？':'还没有账号？';
    switchButton.textContent=registering?'登录':'注册';
    submit.textContent=registering?'注册':'登录';
    forgot.hidden=registering;
    password.autocomplete=registering?'new-password':'current-password';
    password.value='';
    showPassword(false);
    setError(email,'');
    setError(password,'');
    setStatus('');
    result.hidden=true;
    entry.hidden=false;
    dialog.setAttribute('aria-labelledby',heading.id);
    heading.focus({preventScroll:true});
  }

  function showVerification(address) {
    const heading=$('join-result-title');
    heading.textContent='验证邮箱';
    $('join-result-copy').textContent='请查收验证邮件。点击邮件里的链接后，即可用这个邮箱登录小步。';
    $('join-result-address').textContent=address;
    $('join-result-address').hidden=false;
    entry.hidden=true;
    result.hidden=false;
    password.value='';
    showPassword(false);
    dialog.setAttribute('aria-labelledby',heading.id);
    heading.focus();
  }

  async function ensureEmailService() {
    if(await readyEmailClient(status)) return true;
    setStatus(status.textContent,true);
    return false;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if(submit.disabled) return;
    const address=email.value.trim();
    const secret=password.value;
    const addressError=emailFormatError(address);
    const passwordError=passwordPolicyError(secret);
    setError(email,addressError);
    setError(password,passwordError);
    setStatus('');
    if(addressError||passwordError) {
      (addressError?email:password).focus();
      return;
    }
    const action=mode;
    setBusy(true);
    setStatus('正在连接账号服务…');
    try {
      if(!await ensureEmailService() || !dialog.open) return;
      setStatus(action==='register'?'正在注册…':'正在登录…');
      const {data,error}=await requestEmailAuth(action,address,secret);
      if(error) throw error;
      if(!dialog.open) return;
      const user=data?.user;
      if(action==='register' && user && !data.session) {
        showVerification(address);
        return;
      }
      if(!user||!data.session) {
        setStatus(action==='register'?'注册暂未完成，请稍后再试。':'登录失败，请检查邮箱和密码。',true);
        return;
      }
      if(!(user.email_confirmed_at||user.confirmed_at)) {
        setStatus('邮箱尚未验证，请先点击邮件里的验证链接。',true);
        return;
      }
      applySbUser(user);
    }catch(error){
      if(dialog.open) setStatus(sbErrText(error),true);
    }finally{
      setBusy(false);
    }
  }

  async function handleForgot() {
    const address=email.value.trim();
    const addressError=emailFormatError(address);
    setError(email,addressError);
    setStatus('');
    if(addressError) { email.focus(); return; }
    const redirectTo=sbRedirectUrl();
    if(!isAllowedRedirect(redirectTo)) {
      setStatus('回调地址不在白名单内，已阻止发送。',true);
      return;
    }
    setBusy(true);
    setStatus('正在发送重置邮件…');
    try {
      if(!await ensureEmailService() || !dialog.open) return;
      const {error}=await sb.auth.resetPasswordForEmail(address,{redirectTo});
      if(error) throw error;
      setStatus('请查收密码重置邮件，点击链接后设置新密码。');
    }catch(error){
      if(dialog.open) setStatus(sbErrText(error),true);
    }finally{
      setBusy(false);
    }
  }

  form.addEventListener('submit',handleSubmit);
  toggle.addEventListener('click',()=>showPassword(password.type==='password'));
  switchButton.addEventListener('click',()=>showForm(mode==='register'?'login':'register'));
  forgot.addEventListener('click',handleForgot);
  guest.addEventListener('click',()=>$('loginSkip').click());
  $('join-result-login').addEventListener('click',()=>showForm('login'));
  $('join-result-back').addEventListener('click',()=>{
    showForm('register');
    email.focus();
  });
  for(const input of [email,password]) input.addEventListener('input',()=>{
    setError(input,'');
    setStatus('');
  });
  dialog.addEventListener('cancel',event=>event.preventDefault());
  window.xiaobuRegistration={
    close(){
      password.value='';
      showPassword(false);
      if(dialog.open) dialog.close();
    }
  };

  function showIfNeeded(){
    if(!$('welcome').classList.contains('on')) return;
    if(/type=recovery|type%3Drecovery/i.test(location.hash+location.search) || $('resetSheet').classList.contains('on')){
      $('welcome').classList.remove('on');
      return;
    }
    dialog.showModal();
  }

  const boot=$('bootSplash');
  if(boot.classList.contains('off')) showIfNeeded();
  else {
    const observer=new MutationObserver(()=>{
      if(!boot.classList.contains('off')) return;
      observer.disconnect();
      showIfNeeded();
    });
    observer.observe(boot,{attributes:true,attributeFilter:['class']});
  }
})();

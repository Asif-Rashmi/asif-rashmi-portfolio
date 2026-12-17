const dialog=document.querySelector('dialog'),story=document.querySelector('#story');
const stories=[
'<p>Reception records the ticket and payment together. Accounts checks both amounts before they affect the official ledger.</p><small>Sample transaction · LKR</small><p>Ticket charge &nbsp; 50,000<br>Payment received &nbsp; 40,000<br>Starting balance &nbsp; 0</p><output aria-live="polite">Pending · Official balance 0</output><button class="pill primary" id="verify">Approve transaction</button><p>Cloudflare Workers · D1 · Google Drive backups</p>',
'<p>Customers can book a service, request a mechanic and browse vehicle parts. Separate dashboards give customers and administrators their own views of the service process.</p><p>The PHP and MySQL module connects three roles. A driver reports a breakdown, an administrator assigns a mechanic, and the mechanic updates the job status and submits a report.</p><a href="https://github.com/Asif-Rashmi/Garadge-pro.">View source on GitHub ↗</a>',
'<p>Our team cleaned the UNSW-NB15 dataset and balanced the training data with SMOTE. We compared five models and selected Random Forest to classify traffic from CSV files uploaded to Streamlit.</p><p>In VirtualBox, an Ubuntu monitor analysed traffic from a Kali Linux machine. A live classifier handled supported traffic, while a separate behavioural rule flagged TCP port scans. We logged the results and displayed them on a live dashboard.</p><small>Python · Streamlit · Linux</small>'];
document.querySelectorAll('article button[data-project]').forEach((b,i)=>b.onclick=()=>{
document.querySelector('#heading').textContent=b.parentElement.querySelector('h3').textContent;
story.innerHTML=stories[i];dialog.showModal();
if(!i){let approved=false;const btn=document.querySelector('#verify');btn.onclick=()=>{approved=!approved;story.querySelector('output').textContent=approved?'Verified · Official balance 10,000':'Pending · Official balance 0';btn.textContent=approved?'Reset demo':'Approve transaction'}}
});
dialog.onclick=e=>{if(e.target===dialog&& !dialog.matches(':hover'))dialog.close()};

const cinema=document.querySelector('#cinema'), player=cinema.querySelector('video');
document.querySelectorAll('[data-video]').forEach(button=>{
 button.onclick=()=>{
  document.getElementById('clipTitle').textContent=button.dataset.title;
  player.src=button.dataset.video;
  cinema.showModal();
  player.play().catch(()=>{ /* Keep manual controls available. */ });
 };
});
cinema.onclose=()=>{player.pause();player.removeAttribute('src');player.load()};
cinema.onclick=e=>{if(e.target===cinema&&!cinema.matches(':hover')) cinema.close()};

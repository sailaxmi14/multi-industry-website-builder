import{Mt as e,Nt as u,Xt as c,Yt as r,ct as l,k as a,lt as o}from"./index-BJTXJTMq.js";import{i,n,s}from"./format-BV_ygd0O.js";import{t}from"./Modal-BtlvPeEB.js";var d=c(r(),1),f=`
  @page { margin: 16mm; }
  * { box-sizing: border-box; margin: 0; }
  body { color: #16213a; font: 14px/1.5 Inter, Arial, sans-serif; }
  .receipt-top, .receipt-people, .receipt-total {
    display: flex; justify-content: space-between; gap: 32px;
  }
  .receipt-top { padding-bottom: 20px; border-bottom: 2px solid #16213a; }
  .receipt-top svg { width: 34px; height: 34px; }
  .receipt-top strong { font-size: 22px; }
  .receipt-people { margin: 24px 0; }
  .receipt-people dt, .receipt small, .receipt-note { color: #56637a; }
  .receipt-people dd { margin: 0 0 10px; font-weight: 600; }
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 12px 0; border-bottom: 1px solid #dfe6ed; text-align: left; }
  th:last-child, td:last-child { text-align: right; }
  .receipt-total { padding: 16px 0; font-size: 18px; font-weight: 700; }
  .receipt-note { margin-top: 24px; }
`,p=u();function m({payment:u,onClose:c}){let{user:r}=e(),m=d.useRef(null),h=u.companyName||`Deleted website`;return p.jsx(t,{size:`medium`,icon:p.jsx(o,{"aria-hidden":`true`}),title:`Payment receipt`,text:`${u.planName} template for ${h}`,onClose:c,actions:p.jsxs(p.Fragment,{children:[p.jsxs(`button`,{type:`button`,className:`btn btn-outline-primary`,onClick:()=>n(u.transactionId,`Transaction number copied.`),children:[p.jsx(a,{"aria-hidden":`true`}),` Copy Transaction No.`]}),p.jsxs(`button`,{type:`button`,className:`btn btn-primary`,onClick:()=>function(e,u){let c=document.createElement(`iframe`);c.title=`Receipt for printing`,c.style.cssText=`position:fixed;width:0;height:0;border:0;`,document.body.append(c);let r=c.contentDocument;r.title=u;let l=r.createElement(`style`);l.textContent=f,r.head.append(l),r.body.append(r.importNode(e,!0));let a=document.title;document.title=u,c.contentWindow.addEventListener(`afterprint`,()=>{document.title=a,setTimeout(()=>c.remove(),0)}),c.contentWindow.focus(),c.contentWindow.print()}(m.current,`Receipt - ${h}`),children:[p.jsx(l,{"aria-hidden":`true`}),` Print or Save PDF`]})]}),children:p.jsxs(`div`,{className:`receipt`,ref:m,children:[p.jsxs(`div`,{className:`receipt-top`,children:[p.jsx(`strong`,{children:`ClickNGo`}),p.jsx(`span`,{children:i(u.createdAt)})]}),p.jsxs(`dl`,{className:`receipt-people`,children:[p.jsxs(`div`,{children:[p.jsx(`dt`,{children:`Paid by`}),p.jsxs(`dd`,{children:[r.name,p.jsx(`br`,{}),r.email]})]}),p.jsxs(`div`,{children:[p.jsx(`dt`,{children:`Paid with`}),p.jsx(`dd`,{children:u.provider===`stripe`?`Stripe (sandbox)`:u.provider===`razorpay`?`Razorpay (Test Mode)`:`Test payment`})]}),p.jsxs(`div`,{children:[p.jsx(`dt`,{children:`Transaction no.`}),p.jsx(`dd`,{children:u.transactionId})]})]}),p.jsxs(`table`,{children:[p.jsx(`thead`,{children:p.jsxs(`tr`,{children:[p.jsx(`th`,{children:`Item`}),p.jsx(`th`,{children:`Amount`})]})}),p.jsx(`tbody`,{children:p.jsxs(`tr`,{children:[p.jsxs(`td`,{children:[u.planName,` website template`,p.jsx(`br`,{}),p.jsxs(`small`,{children:[h,`, one-time payment`]})]}),p.jsx(`td`,{children:s(u.amount)})]})})]}),p.jsxs(`p`,{className:`receipt-total`,children:[p.jsx(`span`,{children:`Total paid`}),p.jsx(`span`,{children:s(u.amount)})]}),p.jsx(`p`,{className:`receipt-note`,children:`Test payment. No real money was charged, and this is not a tax invoice.`})]})})}export{m as t};
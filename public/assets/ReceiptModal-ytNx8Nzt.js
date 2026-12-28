import{Mt as e,Nt as t,Xt as n,Yt as r,ct as i,k as a,lt as o}from"./index-CuKOZYMc.js";import{i as s,n as c,s as l}from"./format-DyNxEu-h.js";import{t as u}from"./Modal-WRlQlIn4.js";var d=n(r(),1),f=`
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
`;function p(e,t){let n=document.createElement(`iframe`);n.title=`Receipt for printing`,n.style.cssText=`position:fixed;width:0;height:0;border:0;`,document.body.append(n);let r=n.contentDocument;r.title=t;let i=r.createElement(`style`);i.textContent=f,r.head.append(i),r.body.append(r.importNode(e,!0));let a=document.title;document.title=t,n.contentWindow.addEventListener(`afterprint`,()=>{document.title=a,setTimeout(()=>n.remove(),0)}),n.contentWindow.focus(),n.contentWindow.print()}var m=t();function h({payment:t,onClose:n}){let{user:r}=e(),f=d.useRef(null),h=t.companyName||`Deleted website`;return m.jsx(u,{size:`medium`,icon:m.jsx(o,{"aria-hidden":`true`}),title:`Payment receipt`,text:`${t.planName} template for ${h}`,onClose:n,actions:m.jsxs(m.Fragment,{children:[m.jsxs(`button`,{type:`button`,className:`btn btn-outline-primary`,onClick:()=>c(t.transactionId,`Transaction number copied.`),children:[m.jsx(a,{"aria-hidden":`true`}),` Copy Transaction No.`]}),m.jsxs(`button`,{type:`button`,className:`btn btn-primary`,onClick:()=>p(f.current,`Receipt - ${h}`),children:[m.jsx(i,{"aria-hidden":`true`}),` Print or Save PDF`]})]}),children:m.jsxs(`div`,{className:`receipt`,ref:f,children:[m.jsxs(`div`,{className:`receipt-top`,children:[m.jsx(`strong`,{children:`ClickNGo`}),m.jsx(`span`,{children:s(t.createdAt)})]}),m.jsxs(`dl`,{className:`receipt-people`,children:[m.jsxs(`div`,{children:[m.jsx(`dt`,{children:`Paid by`}),m.jsxs(`dd`,{children:[r.name,m.jsx(`br`,{}),r.email]})]}),m.jsxs(`div`,{children:[m.jsx(`dt`,{children:`Paid with`}),m.jsx(`dd`,{children:t.provider===`stripe`?`Stripe (sandbox)`:`Test payment`})]}),m.jsxs(`div`,{children:[m.jsx(`dt`,{children:`Transaction no.`}),m.jsx(`dd`,{children:t.transactionId})]})]}),m.jsxs(`table`,{children:[m.jsx(`thead`,{children:m.jsxs(`tr`,{children:[m.jsx(`th`,{children:`Item`}),m.jsx(`th`,{children:`Amount`})]})}),m.jsx(`tbody`,{children:m.jsxs(`tr`,{children:[m.jsxs(`td`,{children:[t.planName,` website template`,m.jsx(`br`,{}),m.jsxs(`small`,{children:[h,`, one-time payment`]})]}),m.jsx(`td`,{children:l(t.amount)})]})})]}),m.jsxs(`p`,{className:`receipt-total`,children:[m.jsx(`span`,{children:`Total paid`}),m.jsx(`span`,{children:l(t.amount)})]}),m.jsx(`p`,{className:`receipt-note`,children:`Test payment. No real money was charged, and this is not a tax invoice.`})]})})}export{h as t};
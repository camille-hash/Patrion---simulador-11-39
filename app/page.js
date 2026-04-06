'use client';
import { useState } from 'react';

function brl(v){
 return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v||0);
}

export default function Home(){
 const [credito,setCredito]=useState(400000);
 const renda = credito*0.004;

 const msg = `Olá, analisei uma simulação na Patrion.

• Crédito: ${brl(credito)}
• Renda: ${brl(renda)}

Quero estruturar isso.`;

 const link = `https://wa.me/5543996742339?text=${encodeURIComponent(msg)}`;

 return (
  <main style={{padding:40,color:'#fff',textAlign:'center'}}>
    <img src="/logo.png" style={{width:180,marginBottom:20}}/>
    <h1>Simulação Patrion</h1>

    <input value={credito} onChange={e=>setCredito(Number(e.target.value))} />

    <p>{msg}</p>

    <a href={link} target="_blank" style={{
      display:'inline-block',
      marginTop:20,
      padding:'16px 24px',
      background:'#f5d7a0',
      color:'#000',
      borderRadius:12,
      fontWeight:700,
      textDecoration:'none'
    }}>
      Quero estruturar essa estratégia com a Patrion
    </a>
  </main>
 );
}

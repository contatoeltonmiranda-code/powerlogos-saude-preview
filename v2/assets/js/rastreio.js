/* PowerLogos Saúde: medição de campanhas. ÚNICO ficheiro a editar (página e página de obrigado).
   Só liga em powerlogos.pt. Na pré-visualização fica desligado e nada é enviado para o Google nem para a Meta.
   Atenção: o site powerlogos.pt já carrega outro contentor (GTM-K4JRTT35). Não deixar os dois na mesma página. */
(function(){
  var GTM_ID='GTM-5HL7PLPG';
  var META_PIXEL_ID='';   // número do Pixel da Meta: basta preencher aqui. Deixar vazio se o Pixel for instalado dentro do GTM.
  var ATIVO=/^(www\.)?powerlogos\.pt$/.test(location.hostname);

  window.dataLayer=window.dataLayer||[];

  if(ATIVO){
    /* Google Tag Manager (código padrão) */
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer',GTM_ID);
    /* fim do Google Tag Manager */

    if(META_PIXEL_ID){
      /* Pixel da Meta (código padrão) */
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init',META_PIXEL_ID);
      window.fbq('track','PageView');
    }
  }

  // Chamado uma única vez, na página de obrigado, depois de o envio ter sido confirmado.
  window.plLead=function(origem){
    window.dataLayer.push({event:'lead',form_location:origem});
    if(ATIVO && META_PIXEL_ID && window.fbq) window.fbq('track','Lead');
  };
})();

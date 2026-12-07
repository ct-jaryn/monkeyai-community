import fs from 'node:fs';
import path from 'node:path';

// Agent discovery artefacts (AGO): Markdown mirrors, a read-only JSON API, an
// OpenAPI 3.1.0 description, an OpenSearch document and the full llms archive.
// Every value is copied from the same source records the HTML pages use; no
// field is invented here.
export function buildAgentDiscovery(ctx){
  const {out,config,locales,languageNames,ui,tools,guides,models,manifest,abs,url,newest}=ctx;
  const o=config.origin;
  const write=(p,text)=>{const file=path.join(out,p);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,text);};
  const writeJson=(p,data)=>write(p,JSON.stringify(data,null,2)+'\n');
  const mirrorPath=(l,p)=>abs(l,p)+'index.md';
  const localizedLinks=p=>locales.map(k=>'- '+languageNames[k]+': '+abs(k,p)).join('\n');
  const detail=(l,p,extra)=>['- Canonical URL: '+abs(l,p),'- Markdown mirror: '+mirrorPath(l,p),...extra];

  function toolMarkdown(t,l){
    const tr=t[l],u=ui[l];
    const lines=['# '+t.name,'','> '+tr.tagline,'',...detail(l,'tools/'+t.slug,[
      '- Category: '+u[t.category],
      '- Reviewed: '+(t.reviewed||config.updated),
      '- Official URL: '+t.url,
      '- Source: '+(t.sourceUrl||t.url),
    ])];
    if(t.license)lines.push('- License: '+t.license.name+' ('+t.license.url+')');
    lines.push('','## '+u.purposeTitle,tr.description,'','## '+u.bestFor,...tr.useCases.map(x=>'- '+x),'','## '+u.limitsTitle,(tr.caveat||u.limitsUnknown),'','## Languages',localizedLinks('tools/'+t.slug),'');
    return lines.join('\n');
  }

  function guideMarkdown(g,l){
    const tr=g[l],u=ui[l];
    const lines=['# '+tr.title,'','> '+tr.description,'',...detail(l,'docs/'+g.slug,[
      '- Reviewed: '+(g.reviewed||config.updated),
      '- Reading time: '+g.readMinutes+' '+u.minutes,
    ]),''];
    for(const s of tr.sections){
      lines.push('## '+s.heading,'');
      for(const p of s.paragraphs||[])lines.push(p,'');
      for(const b of s.bullets||[])lines.push('- '+b);
      if(s.bullets&&s.bullets.length)lines.push('');
      if(s.table){
        if(s.table.caption)lines.push('**'+s.table.caption+'**','');
        lines.push('| '+s.table.headers.join(' | ')+' |');
        lines.push('| '+s.table.headers.map(()=>'---').join(' | ')+' |');
        for(const row of s.table.rows)lines.push('| '+row.join(' | ')+' |');
        lines.push('');
      }
    }
    if(g.sourceUrls&&g.sourceUrls.length)lines.push('## Sources','',...g.sourceUrls.map(x=>'- '+x),'');
    lines.push('## Languages',localizedLinks('docs/'+g.slug),'');
    return lines.join('\n');
  }

  function modelMarkdown(m,l){
    const tr=m[l];
    const lines=['# '+m.name,'','> '+tr.tagline,'',...detail(l,'models/'+m.slug,[
      '- Provider: '+m.provider,
      '- Access: '+m.access,
      '- Reviewed: '+(m.reviewed||config.updated),
      '- Official URL: '+m.officialUrl,
      '- API documentation: '+m.apiDocsUrl,
    ]),''];
    const overview=Array.isArray(tr.overview)?tr.overview:[tr.overview];
    lines.push('## Overview','',...overview.flatMap(p=>[p,'']));
    lines.push('## Strengths','',...tr.strengths.map(x=>'- '+x),'');
    lines.push('## Limitations','',...tr.limitations.map(x=>'- '+x),'');
    lines.push('## Access note',tr.accessNote,'','## Selection tip',tr.selectionTip,'');
    const related=m.relatedTools.map(slug=>tools.find(t=>t.slug===slug)).filter(Boolean);
    if(related.length)lines.push('## Related tools','',...related.map(t=>'- '+t.name+': '+abs(l,'tools/'+t.slug)),'');
    lines.push('## Sources','',...m.sourceUrls.map(x=>'- '+x),'','## Languages',localizedLinks('models/'+m.slug),'');
    return lines.join('\n');
  }

  for(const l of locales){
    for(const t of tools)write(url(l,'tools/'+t.slug)+'index.md',toolMarkdown(t,l));
    for(const g of guides)write(url(l,'docs/'+g.slug)+'index.md',guideMarkdown(g,l));
    for(const m of models)write(url(l,'models/'+m.slug)+'index.md',modelMarkdown(m,l));
  }

  const updated=[...tools,...guides,...models].map(x=>x.reviewed).filter(Boolean).sort().pop()||config.updated;
  const localeRecord=(l,p,fields)=>({page:abs(l,p),markdown:mirrorPath(l,p),...fields});

  const index={
    name:config.name,
    origin:o,
    description:ui.en.footerText,
    updated,
    languages:locales.map(l=>({code:l,htmlLang:l==='zh'?'zh-Hans':l,name:languageNames[l],home:abs(l)})),
    counts:{tools:tools.length,docs:guides.length,models:models.length,pages:manifest.length},
    endpoints:[
      {path:'/api/index.json',mediaType:'application/json',description:'This index: site metadata, counts and the endpoint list.'},
      {path:'/api/tools.json',mediaType:'application/json',description:'All '+tools.length+' reviewed tool listings with localized summaries.'},
      {path:'/api/docs.json',mediaType:'application/json',description:'All '+guides.length+' guides with their section text.'},
      {path:'/api/models.json',mediaType:'application/json',description:'All '+models.length+' model families with access notes and sources.'},
      {path:'/api/openapi.json',mediaType:'application/openapi+json',description:'OpenAPI 3.1.0 description of every machine-readable endpoint.'},
      {path:'/llms.txt',mediaType:'text/plain; charset=utf-8',description:'Short map of the site for language models.'},
      {path:'/llms-full.txt',mediaType:'text/plain; charset=utf-8',description:'Full archive of every reviewed listing.'},
      {path:'/opensearch.xml',mediaType:'application/opensearchdescription+xml',description:'OpenSearch description for the tool directory search.'},
      {path:'/.well-known/api-catalog',mediaType:'application/linkset+json',description:'RFC 9727 linkset pointing at these endpoints.'},
      {path:'/tools/{slug}/index.md',mediaType:'text/markdown; charset=utf-8',description:'Markdown mirror of a tool page; also under /zh/ and /es/.'},
    ],
  };

  const toolsData={
    name:'MonkeyAI Community tool directory',
    origin:o,
    updated:newest(tools,config.updated),
    count:tools.length,
    tools:tools.map(t=>({
      slug:t.slug,name:t.name,category:t.category,
      officialUrl:t.url,sourceUrl:t.sourceUrl,reviewed:t.reviewed,
      license:t.license||null,
      locales:Object.fromEntries(locales.map(l=>[l,localeRecord(l,'tools/'+t.slug,{
        tagline:t[l].tagline,seoDescription:t[l].seoDescription,description:t[l].description,
        useCases:t[l].useCases,caveat:t[l].caveat,
      })])),
    })),
  };

  const docsData={
    name:'MonkeyAI Community guides',
    origin:o,
    updated:newest(guides,config.updated),
    count:guides.length,
    docs:guides.map(g=>({
      slug:g.slug,category:g.category,readMinutes:g.readMinutes,reviewed:g.reviewed,
      sourceUrls:g.sourceUrls,
      locales:Object.fromEntries(locales.map(l=>[l,localeRecord(l,'docs/'+g.slug,{
        title:g[l].title,description:g[l].description,sections:g[l].sections,
      })])),
    })),
  };

  const modelsData={
    name:'MonkeyAI Community model families',
    origin:o,
    updated:newest(models,config.updated),
    count:models.length,
    models:models.map(m=>({
      slug:m.slug,name:m.name,provider:m.provider,access:m.access,
      officialUrl:m.officialUrl,apiDocsUrl:m.apiDocsUrl,reviewed:m.reviewed,
      relatedTools:m.relatedTools,sourceUrls:m.sourceUrls,
      locales:Object.fromEntries(locales.map(l=>[l,localeRecord(l,'models/'+m.slug,{
        tagline:m[l].tagline,seoTitle:m[l].seoTitle,seoDescription:m[l].seoDescription,
        description:m[l].description,overview:m[l].overview,strengths:m[l].strengths,
        limitations:m[l].limitations,accessNote:m[l].accessNote,selectionTip:m[l].selectionTip,
      })])),
    })),
  };

  const json200=(schema,description)=>({description,content:{'application/json':{schema:{$ref:'#/components/schemas/'+schema}}}});
  const text200=(type,description)=>({description,content:{[type]:{schema:{type:'string'}}}});
  const paths={
    '/api/index.json':{get:{operationId:'getSiteIndex',summary:'Site metadata, counts and endpoint index',responses:{200:json200('SiteIndex','Site index')}}},
    '/api/tools.json':{get:{operationId:'getTools',summary:'All reviewed tool listings',responses:{200:json200('ToolCollection','Tool collection')}}},
    '/api/docs.json':{get:{operationId:'getDocs',summary:'All guides with section text',responses:{200:json200('DocCollection','Guide collection')}}},
    '/api/models.json':{get:{operationId:'getModels',summary:'All model families',responses:{200:json200('ModelCollection','Model collection')}}},
    '/llms.txt':{get:{operationId:'getLlmsTxt',summary:'Short llms.txt map of the site',responses:{200:text200('text/plain','Plain-text map')}}},
    '/llms-full.txt':{get:{operationId:'getLlmsFull',summary:'Full archive of every listing',responses:{200:text200('text/plain','Plain-text archive')}}},
    '/opensearch.xml':{get:{operationId:'getOpenSearch',summary:'OpenSearch description for tool search',responses:{200:text200('application/opensearchdescription+xml','OpenSearch description')}}},
  };
  const prefixes=[['','En'],['zh/','Zh'],['es/','Es']];
  const kinds=[['tools','Tool'],['docs','Doc'],['models','Model']];
  for(const [prefix,label] of prefixes)for(const [kind,singular] of kinds){
    paths['/'+prefix+kind+'/{slug}/index.md']={get:{
      operationId:'get'+label+kind[0].toUpperCase()+kind.slice(1)+'Markdown',
      summary:'Markdown mirror of a '+singular+' page',
      parameters:[{name:'slug',in:'path',required:true,description:singular+' slug',schema:{type:'string'}}],
      responses:{200:{description:'UTF-8 Markdown mirror',content:{'text/markdown':{schema:{type:'string'}}}}},
    }};
  }
  const schemas={
    SiteIndex:{type:'object',required:['name','origin','languages','counts','endpoints'],properties:{
      name:{type:'string'},origin:{type:'string',format:'uri'},description:{type:'string'},updated:{type:'string',format:'date'},
      languages:{type:'array',items:{type:'object',additionalProperties:true}},
      counts:{type:'object',properties:{tools:{type:'integer'},docs:{type:'integer'},models:{type:'integer'},pages:{type:'integer'}}},
      endpoints:{type:'array',items:{type:'object',additionalProperties:true}},
    },additionalProperties:true},
    ToolCollection:{type:'object',required:['count','tools'],properties:{count:{type:'integer'},tools:{type:'array',items:{$ref:'#/components/schemas/Tool'}}},additionalProperties:true},
    Tool:{type:'object',required:['slug','name','category','officialUrl','reviewed','locales'],properties:{
      slug:{type:'string'},name:{type:'string'},category:{type:'string'},officialUrl:{type:'string',format:'uri'},
      sourceUrl:{type:'string',format:'uri'},reviewed:{type:'string',format:'date'},license:{type:['object','null']},
      locales:{type:'object',additionalProperties:{$ref:'#/components/schemas/LocalizedTool'}},
    },additionalProperties:true},
    LocalizedTool:{type:'object',required:['page','markdown','tagline','description','useCases'],properties:{
      page:{type:'string',format:'uri'},markdown:{type:'string',format:'uri'},tagline:{type:'string'},
      seoDescription:{type:'string'},description:{type:'string'},useCases:{type:'array',items:{type:'string'}},caveat:{type:'string'},
    },additionalProperties:true},
    DocCollection:{type:'object',required:['count','docs'],properties:{count:{type:'integer'},docs:{type:'array',items:{$ref:'#/components/schemas/Doc'}}},additionalProperties:true},
    Doc:{type:'object',required:['slug','reviewed','locales'],properties:{
      slug:{type:'string'},category:{type:'string'},readMinutes:{type:'integer'},reviewed:{type:'string',format:'date'},
      sourceUrls:{type:'array',items:{type:'string',format:'uri'}},
      locales:{type:'object',additionalProperties:{$ref:'#/components/schemas/LocalizedDoc'}},
    },additionalProperties:true},
    LocalizedDoc:{type:'object',required:['page','markdown','title','description','sections'],properties:{
      page:{type:'string',format:'uri'},markdown:{type:'string',format:'uri'},title:{type:'string'},description:{type:'string'},
      sections:{type:'array',items:{type:'object',additionalProperties:true}},
    },additionalProperties:true},
    ModelCollection:{type:'object',required:['count','models'],properties:{count:{type:'integer'},models:{type:'array',items:{$ref:'#/components/schemas/Model'}}},additionalProperties:true},
    Model:{type:'object',required:['slug','name','provider','access','officialUrl','reviewed','locales'],properties:{
      slug:{type:'string'},name:{type:'string'},provider:{type:'string'},access:{type:'string'},officialUrl:{type:'string',format:'uri'},
      apiDocsUrl:{type:'string',format:'uri'},reviewed:{type:'string',format:'date'},
      relatedTools:{type:'array',items:{type:'string'}},sourceUrls:{type:'array',items:{type:'string',format:'uri'}},
      locales:{type:'object',additionalProperties:{$ref:'#/components/schemas/LocalizedModel'}},
    },additionalProperties:true},
    LocalizedModel:{type:'object',required:['page','markdown','tagline','description','overview'],properties:{
      page:{type:'string',format:'uri'},markdown:{type:'string',format:'uri'},tagline:{type:'string'},seoTitle:{type:'string'},
      seoDescription:{type:'string'},description:{type:'string'},overview:{type:'array',items:{type:'string'}},
      strengths:{type:'array',items:{type:'string'}},limitations:{type:'array',items:{type:'string'}},
      accessNote:{type:'string'},selectionTip:{type:'string'},
    },additionalProperties:true},
  };
  const openapi={
    openapi:'3.1.0',
    info:{
      title:'MonkeyAI Community read-only API',
      version:'1.0.0',
      summary:'Structured access to the reviewed tools, guides and model families published on monkeyai.online.',
      description:'Every document is static JSON generated from the same source records as the HTML pages. There are no write operations and no authentication.',
      contact:{name:'MonkeyAI Community',url:config.communityRepo+'/issues'},
      license:{name:'Repository license',url:config.communityRepo+'/blob/main/LICENSE'},
    },
    servers:[{url:o}],
    paths,
    components:{schemas},
  };

  writeJson('api/index.json',index);
  writeJson('api/tools.json',toolsData);
  writeJson('api/docs.json',docsData);
  writeJson('api/models.json',modelsData);
  writeJson('api/openapi.json',openapi);

  write('opensearch.xml',[
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<OpenSearchDescription xmlns="http://a9.com/-/spec/opensearch/1.1/">',
    '  <ShortName>MonkeyAI</ShortName>',
    '  <Description>Search reviewed AI tools, model families and setup guides on MonkeyAI Community.</Description>',
    '  <InputEncoding>UTF-8</InputEncoding>',
    '  <OutputEncoding>UTF-8</OutputEncoding>',
    '  <Image width="32" height="32" type="image/png">'+o+'/brand/favicon-32.png</Image>',
    '  <Url type="text/html" method="get" template="'+o+'/tools/?q={searchTerms}"/>',
    '</OpenSearchDescription>',
    '',
  ].join('\n'));

  const full=['# MonkeyAI Community — full archive','',
    '> Complete, source-checked profiles of every tool, guide and model family on MonkeyAI Community. Each record links to its HTML page, its Markdown mirror and the official source behind it.','',
    '- Origin: '+o+'/',
    '- Languages: English '+o+'/ · 简体中文 '+o+'/zh/ · Español '+o+'/es/',
    '- Facts last reviewed: '+updated,
    '- Short map: '+o+'/llms.txt',
    '- Read-only API index: '+o+'/api/index.json',
    '- API catalog (RFC 9727): '+o+'/.well-known/api-catalog',
    '','## Tools',''];
  for(const t of tools){
    full.push('### '+t.name,'',
      '- Page: '+abs('en','tools/'+t.slug),
      '- Markdown: '+mirrorPath('en','tools/'+t.slug),
      '- Category: '+ui.en[t.category],
      '- Reviewed: '+(t.reviewed||config.updated),
      '- Official URL: '+t.url,
      '- Source: '+(t.sourceUrl||t.url));
    if(t.license)full.push('- License: '+t.license.name+' ('+t.license.url+')');
    full.push('',t.en.tagline,'',t.en.description,'','**Best for**','',...t.en.useCases.map(x=>'- '+x),'','**Known limits**','',(t.en.caveat||ui.en.limitsUnknown),'','**Translations**','',localizedLinks('tools/'+t.slug),'');
  }
  full.push('## Guides','');
  for(const g of guides){
    full.push('### '+g.en.title,'',
      '- Page: '+abs('en','docs/'+g.slug),
      '- Markdown: '+mirrorPath('en','docs/'+g.slug),
      '- Reviewed: '+(g.reviewed||config.updated),
      '- Reading time: '+g.readMinutes+' '+ui.en.minutes,'');
    for(const s of g.en.sections){
      full.push('#### '+s.heading,'');
      for(const p of s.paragraphs||[])full.push(p,'');
      for(const b of s.bullets||[])full.push('- '+b);
      if(s.bullets&&s.bullets.length)full.push('');
      if(s.table){
        if(s.table.caption)full.push('**'+s.table.caption+'**','');
        full.push('| '+s.table.headers.join(' | ')+' |');
        full.push('| '+s.table.headers.map(()=>'---').join(' | ')+' |');
        for(const row of s.table.rows)full.push('| '+row.join(' | ')+' |');
        full.push('');
      }
    }
    if(g.sourceUrls&&g.sourceUrls.length)full.push('**Sources**','',...g.sourceUrls.map(x=>'- '+x),'');
    full.push('**Translations**','',localizedLinks('docs/'+g.slug),'');
  }
  full.push('## Model families','');
  for(const m of models){
    full.push('### '+m.name,'',
      '- Page: '+abs('en','models/'+m.slug),
      '- Markdown: '+mirrorPath('en','models/'+m.slug),
      '- Provider: '+m.provider,
      '- Access: '+m.access,
      '- Reviewed: '+(m.reviewed||config.updated),
      '- Official URL: '+m.officialUrl,
      '- API documentation: '+m.apiDocsUrl,'');
    for(const p of m.en.overview)full.push(p,'');
    full.push('**Strengths**','',...m.en.strengths.map(x=>'- '+x),'','**Limitations**','',...m.en.limitations.map(x=>'- '+x),'','**Access note**',m.en.accessNote,'','**Selection tip**',m.en.selectionTip,'','**Sources**','',...m.sourceUrls.map(x=>'- '+x),'','**Translations**','',localizedLinks('models/'+m.slug),'');
  }
  write('llms-full.txt',full.join('\n'));
}

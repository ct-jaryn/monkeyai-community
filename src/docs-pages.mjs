export function createDocsPages({guides,models,tools,ui,url,esc,icon,external,button,crumbs,config}) {
  const order=['start','scenarios','install','models','mcp','faq','learn'];
  const oldGroups={'getting-started':'start','self-hosting':'install','models-and-mcp':'models','choosing-an-ai-model':'models','ai-workflows':'learn','contributing':'learn'};
  const groupOf=g=>g.docGroup||oldGroups[g.slug]||'start';
  // The new comparison guides discuss specific model families and tools, so
  // each guide links back to those records. The model and tool pages link here
  // in turn, which keeps the cluster navigable in both directions.
  const guideResources={
    'choosing-models-for-code-and-documents':{models:['claude','gemini','openai-gpt','qwen','llama'],tools:['cursor','github-copilot','notebooklm','ollama']},
    'workspace-permissions-and-mcp-safety':{models:[],tools:['cursor','github-copilot']}
  };
  function resourceLinks(g,l){
    const spec=guideResources[g.slug];if(!spec)return '';
    const u=ui[l];
    const block=(heading,kind,list)=>{
      const items=list.map(slug=>(kind==='models'?models:tools).find(x=>x.slug===slug)).filter(Boolean);
      if(!items.length)return '';
      return '<section class="docs-related guide-resource-links"><h2>'+esc(heading)+'</h2><div>'+items.map(x=>'<a href="'+url(l,kind+'/'+x.slug)+'">'+esc(x.name)+icon('arrow')+'</a>').join('')+'</div></section>';
    };
    return block(u.models,'models',spec.models||[])+block(u.tools,'tools',spec.tools||[]);
  }
  // The index digest is only a filter key, not a second copy of the guide. Keep
  // the title, description, headings and a couple of representative bullets so
  // the page stays under the compressed size budget as the guide library grows.
  function digestFor(g,l){
    const tr=g[l],parts=[tr.title,tr.description];
    for(const s of tr.sections||[]){
      parts.push(s.heading);
      for(const b of (s.bullets||[]).slice(0,2))parts.push(b);
      if(s.table)parts.push(s.table.caption);
    }
    return parts.join(' ').toLocaleLowerCase();
  }
  function indexWithDigest(l){
    let html=index(l);
    for(const g of guides){
      const marker='data-doc="'+esc(g.slug)+'" data-search="',start=html.indexOf(marker);
      if(start<0)continue;
      const from=start+marker.length,end=html.indexOf('"',from);
      if(end<0)continue;
      html=html.slice(0,from)+esc(digestFor(g,l))+html.slice(end);
    }
    return html;
  }
  const inGroup=key=>guides.filter(g=>groupOf(g)===key);
  for(const g of guides) if(!order.includes(groupOf(g))) throw new Error(`Unknown documentation group: ${groupOf(g)} (${g.slug})`);
  if(new Set(guides.map(g=>g.slug)).size!==guides.length) throw new Error('Duplicate documentation slug');
  const populated=order.filter(key=>inGroup(key).length);
  const docsLinks=(l,g)=>populated.map(key=>`<details class="docs-nav-group" ${groupOf(g)===key?'open':''}><summary>${esc(ui[l].docsGroups[key])}<span aria-hidden="true">⌄</span></summary><div>${inGroup(key).map(gg=>`<a class="${g===gg?'current':''}" ${g===gg?'aria-current="page"':''} href="${url(l,`docs/${gg.slug}`)}">${esc(gg[l].title)}</a>`).join('')}</div></details>`).join('');
  function index(l){const u=ui[l];const groups=populated.map(key=>`<section class="docs-topic-section" id="topic-${key}" data-doc-group="${key}"><div class="docs-topic-head"><div><span class="eyebrow">${esc(u.docsTopics)}</span><h2>${esc(u.docsGroups[key])}</h2></div><span class="docs-topic-count">${inGroup(key).length} ${u.docsCount}</span></div><div class="docs-results">${inGroup(key).map(g=>{const tr=g[l];const searchable=[tr.title,tr.description,...tr.sections.flatMap(s=>[s.heading,...(s.bullets||[]),...(s.table?[s.table.caption,...s.table.headers,...s.table.rows.map(row=>row[0])]:[])])].join(' ').toLocaleLowerCase();return `<a class="doc-result" data-doc="${esc(g.slug)}" data-search="${esc(searchable)}" href="${url(l,`docs/${g.slug}`)}"><span class="doc-result-icon">${icon(key==='install'?'code':key==='faq'?'search':key==='mcp'?'spark':'book')}</span><span class="doc-result-body"><strong>${esc(tr.title)}</strong><span>${esc(tr.description)}</span><small>${esc(g.readMinutes)} ${esc(u.minutes)}</small></span><span class="doc-result-arrow">${icon('arrow')}</span></a>`;}).join('')}</div></section>`).join('');return `<section class="page-head shell"><span class="eyebrow">${u.docsEyebrow}</span><h1>${u.docsHeadline}</h1><p>${u.docsDescription}</p></section><section class="shell docs-home" data-count-label="${esc(u.docsCount)}" data-count-label-one="${esc(u.docsCountOne)}"><div class="docs-intro"><span>${icon('book')}</span><p>${u.docsSourceNotice}</p>${external(config.officialDocs,u.officialDocs)}</div><noscript><p class="noscript-note">${esc(u.noScriptDocs)}</p></noscript><div class="docs-home-search"><div class="search-field">${icon('search')}<input id="doc-search" type="search" placeholder="${esc(u.docsSearch)}" aria-label="${esc(u.docsSearch)}" autocomplete="off"></div><span id="doc-count" aria-live="polite">${guides.length} ${u.docsCount}</span></div><nav class="docs-topics" aria-label="${esc(u.docsGroupLabel)}">${populated.map(key=>`<a href="#topic-${key}">${esc(u.docsGroups[key])}</a>`).join('')}</nav><div id="docs-groups">${groups}</div><div id="doc-empty" class="doc-empty" hidden><h2>${esc(u.docsEmptyTitle)}</h2><p>${u.docsEmpty}</p><button class="button secondary" id="doc-clear">${u.docsClear}</button><a class="text-link" id="empty-search-tools" href="${url(l,'tools')}" data-template="${esc(u.emptySearchTools)}" hidden></a></div></section>`;}
  function detail(g,l){const u=ui[l],tr=g[l],group=groupOf(g),near=inGroup(group).filter(other=>other!==g).slice(0,3),allIndex=guides.indexOf(g),next=near[0]||guides[(allIndex+1)%guides.length];const stamp=g.reviewed||config.updated;
    return `<div class="shell">${crumbs(l,[[u.docs,url(l,'docs')],[tr.title]])}<div class="docs-layout"><details class="mobile-guide-nav"><summary>${icon('book')}${u.docs}<span>⌄</span></summary><div>${docsLinks(l,g)}</div></details><aside class="docs-sidebar" aria-labelledby="docs-nav-title"><h2 id="docs-nav-title">${u.docs}</h2>${docsLinks(l,g)}<hr>${external(config.officialDocs,u.officialDocs)}</aside><article class="guide-article prose"><span class="eyebrow">${esc(u.docsGroups[group])} · ${u.guideLabel}</span><h1>${esc(tr.title)}</h1><p class="lead">${esc(tr.description)}</p><div class="article-meta"><span>${g.readMinutes} ${u.minutes}</span><span>${u.updated}: ${esc(stamp)}</span></div><div class="info-note">${icon('book')}<p>${u.docsSourceNotice}</p></div><details class="guide-toc"><summary>${u.onPage}<span aria-hidden="true">⌄</span></summary><nav>${tr.sections.map((s,i)=>`<a href="#section-${i+1}">${esc(s.heading)}</a>`).join('')}</nav></details>${g.slug==='choosing-an-ai-model'?`<div class="guide-model-links">${button(url(l,'models'),u.allModels,true)}${button(url(l,'models/compare'),u.modelCompare,true)}</div>`:''}${g.slug==='design-tasks'?`<div class="guide-model-links">${inGroup('scenarios').map((s,i)=>button(url(l,`docs/${s.slug}`),u.scenarioLabels[i]||s[l].title,true)).join('')}</div>`:''}${tr.sections.map((s,i)=>`<section id="section-${i+1}"><h2>${esc(s.heading)}</h2>${(s.paragraphs||[]).map(p=>`<p>${esc(p)}</p>`).join('')}${s.bullets?.length?`<ul>${s.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}${s.table?`<p class="table-scroll-hint">${u.tableScrollHint}${icon('arrow')}</p><div class="table-scroll" tabindex="0" role="region" aria-label="${esc(s.table.caption)}"><table class="client-choice-table"><caption>${esc(s.table.caption)}</caption><thead><tr>${s.table.headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(row=>`<tr>${row.map((cell,i)=>i?`<td>${esc(cell)}</td>`:`<th scope="row">${esc(cell)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}${s.code?`<div class="code-block"><button class="copy-code">${u.copyCode}</button><pre><code><!--email_off-->${esc(s.code)}<!--/email_off--></code></pre></div>`:''}</section>`).join('')}${Array.isArray(g.relatedSlugs)&&g.relatedSlugs.length?`<p>${esc(u.docsRelated)}: ${g.relatedSlugs.map(slug=>{const target=guides.find(item=>item.slug===slug);return target?`<a href="${url(l,'docs/'+slug)}">${esc(target[l].title)}</a>`:''}).filter(Boolean).join(' · ')}</p>`:''}<section class="source-box"><h2>${u.sources}</h2><ul>${g.sourceUrls.map(s=>`<li>${external(s,esc(new URL(s).hostname+new URL(s).pathname.replace(/\/$/,'')))}</li>`).join('')}</ul></section>${near.length?`<section class="docs-related"><h2>${u.docsRelated}</h2><div>${near.map(r=>`<a href="${url(l,`docs/${r.slug}`)}">${esc(r[l].title)}${icon('arrow')}</a>`).join('')}</div></section>`:''}<a class="next-guide" href="${url(l,`docs/${next.slug}`)}"><span>${u.next}</span><strong>${esc(next[l].title)} ${icon('arrow')}</strong></a></article><aside class="toc" aria-labelledby="toc-title"><h2 id="toc-title">${u.onPage}</h2>${tr.sections.map((s,i)=>`<a href="#section-${i+1}">${esc(s.heading)}</a>`).join('')}</aside></div></div>`;
  }
  return {index:indexWithDigest,detail:(g,l)=>{const html=detail(g,l),links=resourceLinks(g,l);return links?html.replace('</article><aside class="toc"',links+'</article><aside class="toc"'):html;}};
}

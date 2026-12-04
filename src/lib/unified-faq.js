/**
 * Make FAQ sections in legacy rich text use native disclosure cards.
 * Presentation-only transform. The original question heading/paragraph and
 * every answer node are retained; the dedicated FAQ page does not call this.
 * Sections without a clear FAQ heading and question/answer pairs are untouched.
 */
const plain = html => String(html??'')
  .replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;/gi,' ')
  .replace(/&amp;/gi,'&').replace(/\s+/g,' ').trim();

// Newer CMS batches use "[Product] Group Buy Questions" as their FAQ heading.
const faqTitle = text => {
  const title=plain(text);
  return /\b(?:faq(?:s)?|frequently asked questions)\b/i.test(title)
    || /\bgroup buy questions(?:\s*(?:(?:and|&)\s*answers|answered))?\s*[:.!]?$/i.test(title)
    || /\b(?:product|tool|service|access)\s+questions(?:\s*(?:(?:and|&)\s*answers|answered))?\s*[:.!]?$/i.test(title);
};
const isQuestion = text => {
  const candidate=plain(text).replace(/^\s*(?:Q\s*\d*\s*[.:)]|\d+\s*[.)])\s*/i,'').trim();
  return candidate.length>=8 && candidate.length<=180 && /\?\s*$/.test(candidate);
};
const isFaqQuestionBlock = html => isQuestion(html) ||
  (/^<p\b/i.test(html) && /<strong\b[^>]*>\s*<a\b[^>]*>[^<]{8,160}<\/a>\s*<\/strong>/i.test(html) && plain(html).length<=180);
const blockRe = /<(h[2-5]|p)\b[^>]*>[\s\S]*?<\/\1>/gi;
const headingRe = /<h([2-5])\b[^>]*>[\s\S]*?<\/h\1>/gi;
const trailingDivider = /(?:\s*<hr\b[^>]*\/?>\s*)+$/gi;

export function unifyRichTextFaqs(html) {
  const source=String(html??'');
  if(!/faq|frequently asked|group buy questions|product questions|tool questions|service questions|access questions/i.test(source))return source;
  const headings=[...source.matchAll(headingRe)];
  const sections=headings.filter(match=>faqTitle(plain(match[0])) && !isQuestion(match[0]));
  if(!sections.length)return source;
  let output=source;
  // Backwards so replacement positions stay valid.
  for(let sectionIndex=sections.length-1;sectionIndex>=0;sectionIndex--){
    const heading=sections[sectionIndex];
    const bodyStart=heading.index+heading[0].length;
    const level=Number(heading[1]);
    const nextFAQ=sections[sectionIndex+1]?.index??source.length;
    let end=nextFAQ;
    // A new major heading that is not a question ends the FAQ region.
    for(const h of headings){
      if(h.index<bodyStart||h.index>=end)continue;
      if(Number(h[1])<=level && !isQuestion(h[0])){end=h.index;break}
    }
    const body=source.slice(bodyStart,end);
    const questions=[...body.matchAll(blockRe)]
      .filter(match=>isFaqQuestionBlock(match[0]))
      .filter(match=>/^<h/i.test(match[0])||(/^<p/i.test(match[0])&&plain(match[0]).length<=180));
    if(!questions.length)continue;
    // Only transform content that provides an actual answer after the question.
    const valid=questions.filter((q,i)=>{
      const answerEnd=questions[i+1]?.index??body.length;
      return /\S/.test(body.slice(q.index+q[0].length,answerEnd).replace(/<hr\b[^>]*\/?>/gi,'').replace(/<[^>]*>/g,''));
    });
    if(!valid.length)continue;
    const first=valid[0].index;
    let cards='';
    valid.forEach((q,i)=>{
      const answerEnd=valid[i+1]?.index??body.length;
      let answer=body.slice(q.index+q[0].length,answerEnd);
      answer=answer.replace(trailingDivider,'').replace(/^(?:\s*<hr\b[^>]*\/?>\s*)+/gi,'');
      const question=q[0].replace(/^<p\b[^>]*>/i,'<p class="stgb-unified-faq__question">')
        .replace(/^<h([2-5])\b([^>]*)>/i,(_m,n,attrs)=>'<h'+n+' class="stgb-unified-faq__question"'+attrs+'>');
      cards+='<details class="stgb-unified-faq__item"><summary class="stgb-unified-faq__summary">'+question+'</summary><div class="stgb-unified-faq__answer">'+answer+'</div></details>';
    });
    output=output.slice(0,bodyStart)+body.slice(0,first)+'<div class="stgb-unified-faq" data-unified-faq>'+cards+'</div>'+output.slice(end);
  }
  return output;
}

import {plainExcerpt} from './excerpt-text.js';
/** Preserve WordPress theme content rendering, without mutating imported records. */
const textOnly = v => String(v??'')
  .replace(/<[^>]*>/g,' ')
  .replace(/&nbsp;|&#160;/gi,' ')
  .replace(/&amp;/gi,'&')
  .replace(/&quot;/gi,'"')
  .replace(/&#0?39;|&apos;/gi,"'")
  .replace(/&lt;/gi,'<')
  .replace(/&gt;/gi,'>')
  .replace(/\s+/g,' ').trim();

/** stgb_prepare_editor_content_headings() / inc/content-headings.php */
export function prepareEditorContentHeadings(title, html) {
  let src = String(html??'');
  const first = src.match(/^\s*<h1\b[^>]*>([\s\S]*?)<\/h1>\s*/i);
  if (first && textOnly(first[1])===textOnly(title)) src=src.slice(first[0].length);
  return src.replace(/<h1(\s[^>]*)?>/gi,'<h2$1>').replace(/<\/h1>/gi,'</h2>');
}

/** WordPress wp_trim_words() equivalent for usual English excerpts. */
export function trimWordExcerpt(raw,count=24) {
  let plain=plainExcerpt(raw).replace(/\[[^\]]+\]/g,'').trim();
  const words=plain.match(/\S+/g)||[];
  return words.length>count?words.slice(0,count).join(' ')+'…':plain;
}

/** PHP stgb_product_logo_data() CRC32 lowercased-name palette. */
const FALLBACK_COLORS=['#0d9488','#f97316','#2563eb','#7c3aed','#db2777','#059669','#dc2626','#0891b2'];
function crc32(data){
  let c=0xffffffff;
  for(const b of new TextEncoder().encode(data)){
    c^=b;
    for(let i=0;i<8;i++)c=(c&1)?(c>>>1)^0xedb88320:c>>>1;
  }
  return (c^0xffffffff)>>>0;
}
export function productLogoData(name) {
  const original=String(name??'').replace(/<[^>]*>/g,'').trim();
  const words=original.split(/\s+/).filter(Boolean);
  const initials=(words.slice(0,2).map(w=>[...w][0].toLocaleUpperCase()).join('')||'ST');
  const color=FALLBACK_COLORS[crc32(String(name??'').toLowerCase())%FALLBACK_COLORS.length];
  return {initials,color};
}

/** Display consecutive customer-review screenshots as a responsive gallery.
 * Only groups existing image + zoom-link pairs; leaves all copy and URLs intact. */
export function layoutReviewScreenshots(html) {
  // The legacy app subdomain no longer reliably serves these review PNGs.
  // Identical named originals are committed under public/media/wp-uploads/.
  // Rewrite only the five known Semrush review URLs (including zoom hrefs).
  const src=String(html??'').replace(
    /https:\/\/app\.seotoolsgroupbuy\.us\/wp-content\/uploads\/2026\/09\/semrush-review-([1-5])-2\.png/gi,
    (_url,number)=>'/media/wp-uploads/2026/09/semrush-review-'+number+'-2.png'
  );
  const pair=/<img\b[^>]*\balt=["'][^"']*(?:review|WhatsApp)[^"']*["'][^>]*>\s*<p>\s*<a\b[^>]*>\s*Click to zoom\s*<\/a>\s*<\/p>/gi;
  const pairs=[...src.matchAll(pair)];
  if(pairs.length<2)return src;
  // Only combine immediately adjacent matches; ordinary product images remain untouched.
  let result='',cursor=0,i=0;
  while(i<pairs.length){
    let j=i+1;
    while(j<pairs.length && /^\s*$/.test(src.slice(pairs[j-1].index+pairs[j-1][0].length,pairs[j].index)))j++;
    if(j-i<2){i++;continue}
    const begin=pairs[i].index,end=pairs[j-1].index+pairs[j-1][0].length;
    result+=src.slice(cursor,begin)+'<div class="stgb-review-gallery">';
    for(let k=i;k<j;k++)result+='<div class="stgb-review-gallery__item">'+pairs[k][0]+'</div>';
    result+='</div>';
    cursor=end;i=j;
  }
  // The imported review carousel was flattened into static HTML. Remove only
  // its orphaned control labels immediately around a generated screenshot gallery.
  let rendered=result+src.slice(cursor);
  rendered=rendered.replace(/<p>\s*Prev\s*Next\s*<\/p>(\s*<div class="stgb-review-gallery">)/gi,'$1');
  rendered=rendered.replace(/(<\/div>\s*<p>\s*Join our WhatsApp group for daily updates and fast support\.\s*<\/p>)\s*<p>\s*Review\s*<\/p>\s*<p>\s*Close\s*<\/p>/gi,'$1');
  rendered=rendered.replace(/(<\/div>)\s*<p>\s*(Join our WhatsApp group for daily updates and fast support\.)\s*<\/p>(?=\s*<h[1-6]\b)/gi,
    '$1<div class="stgb-review-gallery__footer"><span>$2</span></div>');
  return rendered;
}

/** Convert existing short-description list items into Ahrefs-style hero rows.
 * CMS HTML is not modified. Only existing terms/values are shown, and non-list
 * copy stays in its original place. Unstructured items get a single full-width
 * cell rather than an invented label or promise. */
export function productHeroShortDescription(html) {
  const src=String(html??'');
  if (!/<(?:ul|ol)\b/i.test(src)) return src;
  const escapeHtml=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  return src.replace(/<(ul|ol)\b[^>]*>([\s\S]*?)<\/\1>/gi,(whole,tag,inner)=>{
    // Leave nested or rich interactive lists intact.
    if(/<(?:ul|ol|img|iframe|table|a)\b/i.test(inner))return whole;
    const items=[...inner.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)];
    if(!items.length)return whole;
    const rows=items.map((item)=>{
      // Decode HTML entities before splitting labels and values; escaping happens later.
      // E.g. Canva's &#8211; must be a real en dash, not visible "&amp;#8211;".
      const decoded=textOnly(item[1])
        .replace(/&#(x[0-9a-f]+|[0-9]+);/gi,(_match,entity)=>{
          const code=entity[0].toLowerCase()==='x'?parseInt(entity.slice(1),16):parseInt(entity,10);
          return Number.isInteger(code)&&code>0&&code<=0x10ffff&&!(code>=0xd800&&code<=0xdfff)
            ?String.fromCodePoint(code):_match;
        })
        .replace(/&(ndash|mdash|minus|nbsp|amp|quot|apos);/gi,(_match,name)=>({
          ndash:'–',mdash:'—',minus:'−',nbsp:' ',amp:'&',quot:'"',apos:"'"
        })[name.toLowerCase()]??_match);
      const original=decoded.replace(/\s+/g,' ').trim();
      if(!original)return '';
      const parts=original.match(/^(.{1,65}?)\s*(?:[–—:]|\s-\s)\s*(.+)$/);
      if(parts){
        return '<div class="stgb-hero-facts__row"><span class="stgb-hero-facts__label">'+escapeHtml(parts[1])+'</span><span class="stgb-hero-facts__value">'+escapeHtml(parts[2])+'</span></div>';
      }
      return '<div class="stgb-hero-facts__row stgb-hero-facts__row--single"><span class="stgb-hero-facts__value">'+escapeHtml(original)+'</span></div>';
    }).join('');
    return rows?'<div class="stgb-hero-facts">'+rows+'</div>':whole;
  });
}

/** Remove only orphaned, empty responsive-media shells left by WP imports.
 * They have a zero-height inner div with percentage padding but no actual
 * img/iframe/video. Original CMS records and meaningful embeds stay intact. */
export function removeEmptyMediaPlaceholders(html) {
  return String(html??'').replace(
    /<div\b([^>]*)>\s*<div\b([^>]*)>\s*<\/div>\s*(?:<\/p>\s*)?<\/div>/gi,
    (whole,outer,inner)=>{
      const isMediaShell=!outer.trim() || /max-width\s*:\s*\d+(?:\.\d+)?(?:vh|vw|px|%)/i.test(outer);
      const hasRatio=/padding-bottom\s*:\s*\d+(?:\.\d+)?%/i.test(inner);
      const zeroHeight=/height\s*:\s*0(?:px)?(?:\s*;|\s*$)/i.test(inner);
      return isMediaShell&&hasRatio&&zeroHeight?'':whole;
    }
  );
}

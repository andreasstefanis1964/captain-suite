export function contentUrl(lang) {
 const k={el:'El',en:'En',de:'De'}[lang]
 if(!k) throw Error('Invalid language')
 const title=lang==='el'?'title':'coalesce(title'+k+',title)'
 const query=`{
 "suite":*[_id=="suite-${lang}" && _type=="suite"][0]{...,"photo":cover.asset->url},
 "regions":*[_type=="guideRegion"]{category,"name":${title},"intro":coalesce(intro${k},introEl)},
 "places":*[_type=="destination"]|order(position asc,_id asc){
 _id,category,walking,target,"name":${title},"copy":coalesce(description${k},descriptionEl),
 "meters":coalesce(meters${k},meters),"photo":coalesce(image${k}.asset->url,image.asset->url)}
 }`
 return 'https://cidc8mlq.apicdn.sanity.io/v2025-02-19/data/query/production?perspective=published&query='+encodeURIComponent(query)
}

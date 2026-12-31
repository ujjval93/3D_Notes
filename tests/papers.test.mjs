import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const papers=JSON.parse(fs.readFileSync('app/papers/papers.json'))
test('UP Board language subjects cover all five exam years in both classes',()=>{
 for(const grade of [10,12])for(const subject of ['hindi','english']){
   const entries=papers.filter(p=>p.grade===grade&&p.subject===subject)
   assert.deepEqual(entries.map(p=>p.year).sort(),[2022,2023,2024,2025,2026])
   for(const entry of entries)assert.equal(entry.medium,subject==='english'?'en':'hi')
 }
})
test('Unique UP Board paper links agree with the subject, class, year and code',()=>{
 const seen=new Set()
 for(const paper of papers){
   const {grade,subject,year,code,url,medium,pages}=paper
   assert.equal(url,'https://www.upboardonline.com/papers/up-board-class-'+grade+'-'+subject+'-'+code.toLowerCase()+'-'+year+'.pdf')
   assert.ok(['hi','en','both','sa'].includes(medium)&&pages>1)
   const key=[grade,subject,year].join('/')
   assert.ok(!seen.has(key),key)
   seen.add(key)
 }
})

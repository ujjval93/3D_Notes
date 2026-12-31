import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const bank=JSON.parse(fs.readFileSync('dist/data/talent.json'))
test('Talent Hunt covers all seven grades and 19 papers with unique, complete MCQs',()=>{
 assert.deepEqual(Object.keys(bank),['6','7','8','9','10','11','12'])
 const papers=new Set(),seen=new Set()
 for(const [grade,items] of Object.entries(bank)){
  assert.equal(items.length,20)
  for(const q of items){
   assert.equal(parseInt(q.source),Number(grade))
   papers.add(q.source)
   assert.ok(Number.isInteger(q.number)&&q.number>0&&q.number<=100)
   assert.ok(q.question.trim()&&!seen.has(q.question))
   seen.add(q.question)
   assert.equal(q.options.length,4)
   assert.equal(new Set(q.options).size,4)
   assert.ok(q.options.every(o=>o.trim()))
   assert.ok(Number.isInteger(q.correct)&&q.options[q.correct])
  }
 }
 assert.equal(papers.size,19)
})

import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:64*1024*1024})
const hash=s=>createHash('sha256').update(s).digest('hex')
const blocked=new Set(readFileSync(new URL('../maintenance/blocked-digests.txt', import.meta.url),'utf8').trim().split(/\s+/))
const restricted=/face.?ref|body.?ref|group.?ref|master.?sheet|private.?lore|secret.?family|image.?guidelines|night.?master.?canon|night.?timeline|레퍼런스|비공개|내부용|검수용|미확정|\.zip$|\.rar$|\.7z$|\.psd$|\.env($|\.)|\.pem$|resonance\/(11|12|report|r49|r5[0-3])\.webp$/i
const checked=new Set()
function scan(ref){
 const rows=(ref?git('ls-tree','-rz',ref):git('ls-files','-sz')).split('\0').filter(Boolean)
 const media=[],errors=[],texts=[]
 let expected
 for(const row of rows){
  const pos=row.indexOf('\t'),path=row.slice(pos+1),meta=row.slice(0,pos).split(' '),id=meta[ref?2:1]
  if(!/^100(644|755)$/.test(meta[0])||blocked.has(hash(id))||restricted.test(path.normalize('NFC')))errors.push(path)
  if(path==='maintenance/approved-media.sha256')expected=git('cat-file','blob',id).trim()
  else if(!path.startsWith('.githooks/')&&!/\.(yml|md|json|css|js|mjs|jsx)$|^\.(gitignore|node-version|nvmrc)$/.test(path))media.push(path+'\0'+id)
  else if(/^(src|public|media)\//.test(path)&&!checked.has(id))texts.push([path,id])
 }
 for(const [path,id] of texts){
  const body=git('cat-file','blob',id).normalize('NFC')
  if(/secret.?family|private.?lore|face.?reference|body.?reference|master.?sheet|구매자 전용 수치|연구관 관찰 기록|대상자 특이사항|매칭률\s*1위|\b\d{2}\.\d{2}\s*%|data:image\/[^;]+;base64,[A-Za-z0-9+/]{4096}|\0/i.test(body))errors.push(path)
  checked.add(id)
 }
 if(errors.length)throw Error('Private material or unsafe path: '+errors.slice(0,5).join(', '))
 const digest=hash(media.sort().join('\n'))
 if(expected!==digest)throw Error('Review staged media changes before approving maintenance/approved-media.sha256. Candidate: '+digest)
}
if(process.argv.includes('--push')){
 const commits=new Set()
 for(const line of readFileSync(0,'utf8').trim().split('\n')){
  const [,head,,base]=line.split(' ')
  if(!head||/^0+$/.test(head))continue
  commits.add(head)
  const args=/^0+$/.test(base)?[head,'--not','--remotes']:[base+'..'+head]
  for(const c of git('rev-list',...args).trim().split('\n'))if(c)commits.add(c)
 }
 for(const c of commits)scan(c)
}else scan()
console.log('Publication checks passed')

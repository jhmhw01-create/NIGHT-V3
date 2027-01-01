import {existsSync,readdirSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
if(!process.env.CI && existsSync('.git')){
 const run=(...args)=>spawnSync('git',args,{encoding:'utf8'})
 const current=run('config','--get','core.hooksPath')
 const dir=run('rev-parse','--git-path','hooks').stdout.trim()
 if(current.status===1&&(!existsSync(dir)||readdirSync(dir).every(name=>name.endsWith('.sample')))){
  if(run('config','--local','core.hooksPath','.githooks').status)throw Error('Cannot install privacy hooks')
 }else if(current.stdout.trim()!=='.githooks')console.warn('Keep existing hooks. Chain .githooks/pre-commit and .githooks/pre-push manually.')
}

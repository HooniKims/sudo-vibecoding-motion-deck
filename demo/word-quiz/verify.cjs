// CDP-only verification. No Playwright runtime or installation.
const {spawnSync}=require('node:child_process');
const path=require('node:path');
const result=spawnSync(process.execPath,[path.join(__dirname,'../../brief/v9_demo_check.mjs')],{stdio:'inherit'});
process.exit(result.status??1);

import assert from 'node:assert/strict';
import {newProject} from '../lib/research/domain.ts';
import {create,getWorkspace,getProjectHistory,getRunCheckpoint,getWorkflowCheckpoint} from '../lib/research/store.ts';

const project=newProject({title:'loading fixture',audience:'test users',decision:'validate'},true);
project.run={
 id:'run-loading-fixture',adapter:'qwen',model:'qwen4-max',mode:'single',scenario:'normal',
 executorVersion:'test',revision:project.revision,evidenceVersion:project.evidenceVersion||0,
 status:'running',created:'2026-12-15T00:00:00.000Z',updated:'2026-12-15T00:00:01.000Z',
 tasks:[{id:'research',label:'research',role:'coordinator',deps:[],status:'running',attempts:1,error:'',elapsedMs:12,inputSnapshot:{large:'private task snapshot'},output:{large:'private model output'},calls:[]}],
 budget:{limit:2,attempts:1,contextChars:16000},lease:{callId:'call-loading-fixture',taskId:'research',expires:'2026-12-15T00:01:00.000Z'},report:'large report body',simulation:false
};
project.workflow={
 id:'workflow-loading-fixture',mode:'single',status:'running',stage:'analyze',revision:project.revision,evidenceVersion:project.evidenceVersion||0,
 created:'2026-12-15T00:00:00.000Z',updated:'2026-12-15T00:00:01.000Z',error:'',needsRetry:false,
 lease:{callId:'workflow-call-fixture',expires:'2026-12-15T00:01:00.000Z'},
 budget:{modelAttempts:1,modelLimit:4},
 records:[{id:'workflow-call-fixture',stage:'analyze',kind:'model',state:'running',started:'2026-12-15T00:00:00.000Z',elapsedMs:12,error:'',input:{large:'private input'},output:{large:'private output'},usage:{input_tokens:10,output_tokens:5},agentTools:[{name:'search',status:'executed'}]}],
 report:'large workflow report',analysisRun:{large:'full analysis run'},limitations:[]
};
project.runHistory=[{id:'old-run-loading-fixture',status:'completed'}];
project.workflowHistory=[{id:'old-workflow-loading-fixture',status:'completed'}];
await create(project);

const workspace=await getWorkspace(project.id);
assert.ok(workspace);
assert.equal(workspace.runHistory,undefined);
assert.equal(workspace.workflowHistory,undefined);
assert.equal(workspace.run.id,project.run.id);
assert.equal(workspace.workflow.id,project.workflow.id);

assert.deepEqual(await getProjectHistory(project.id,'run'),project.runHistory);
assert.deepEqual(await getProjectHistory(project.id,'workflow'),project.workflowHistory);

const run=await getRunCheckpoint(project.id);
assert.equal(run.version,project.version);
assert.equal(run.run.id,project.run.id);
assert.equal(run.run.tasks[0].status,'running');
assert.equal(run.run.tasks[0].output,undefined);
assert.equal(run.run.tasks[0].inputSnapshot,undefined);
assert.ok(JSON.stringify(run).length<2000);

const workflow=await getWorkflowCheckpoint(project.id);
assert.equal(workflow.workflow.id,project.workflow.id);
assert.equal(workflow.workflow.records[0].state,'running');
assert.equal(workflow.workflow.records[0].output,undefined);
assert.equal(workflow.workflow.records[0].input,undefined);
assert.ok(JSON.stringify(workflow).length<2000);

async function get(path){const response=await globalThis.__apiTestFetch('http://127.0.0.1:4173'+path,{method:'GET'});return {status:response.status,data:await response.json()};}
let response=await get('/api/projects/'+project.id+'?view=workspace');
assert.equal(response.status,200);
assert.equal(response.data.project.runHistory,undefined);
assert.equal(response.data.project.workflowHistory,undefined);
response=await get('/api/projects/'+project.id+'?view=run-history');
assert.deepEqual(response.data.history,project.runHistory);
response=await get('/api/projects/'+project.id+'/run?view=checkpoint');
assert.equal(response.data.run.id,project.run.id);
response=await get('/api/projects/'+project.id+'/workflow?view=checkpoint');
assert.equal(response.data.workflow.id,project.workflow.id);
response=await get('/api/projects/'+project.id);
assert.equal(response.data.project.runHistory[0].id,'old-run-loading-fixture');
console.log('PASS project loading: lazy histories and compact execution checkpoints');

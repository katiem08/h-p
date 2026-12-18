const PUMPS=[
['aug2','Both laws were just, though they say opposite things',[
{k:'ask',q:'Warm-up: a speed limit of 15 mph near a school during school hours, 35 mph at night. Two different rules for the same road. Is one of them unjust?',o:[
['No: both serve the same deeper aim (people’s safety) in different conditions. The rule changes; the aim doesn’t',1,'That is the shape of Augustine’s distinction. A city’s law can justly change; what makes each version just is an unchanging standard behind it.'],
['Yes, one must be wrong',0,'Both are just, because both serve safety under different conditions. A changing rule can be just because of an unchanging aim behind it.']]}]],
['aug2','<b>What can make the mind a slave of desire?</b>',[
{k:'ask',q:'Warm-up: you’re on a diet and there’s a cookie. Can the cookie itself <b>force</b> you to eat it?',o:[
['No: it can tempt me, but eating it takes my consent. The cookie is weaker than my decision',1,'That is Augustine’s point about inferior things: desire and its objects can tempt but can’t compel the mind. Only the will itself can give in.'],
['Yes',0,'A cookie can’t move your hand. It tempts; you consent. Only your will can hand control to the craving.']]}]],
['aug1','Test case: a slave kills his master',[
{k:'ask',q:'Warm-up: two people both want to keep their job. One works hard and would accept losing it if it came to that. The other is so terrified of losing it that he lies and sabotages a coworker. What’s the difference?',o:[
['Not what they want, but how they love it: the second loves something he could lose so much that he’ll do wrong to keep it',1,'That is exactly Augustine’s definition of lust (libido): loving things that can be taken from you against your will, so that you’ll do wrong to keep them.'],
['The first doesn’t want the job',0,'Both want it. The second clings to something losable so tightly that he does wrong. That clinging is libido.']]}]]
];
for(const [id,anchor,steps] of PUMPS){const l=L.find(x=>x.id===id);if(!l){console.warn('no lesson',id);continue}
 const i=l.steps.findIndex(s=>((s.q||'')+(s.t||'')+(s.term||'')).includes(anchor));if(i<0){console.warn('no anchor',id,anchor);continue}
 l.steps.splice(i,0,...steps)}

// First-principles warm-ups inserted before the hard moves. Each entry: [lesson id, anchor text in an existing step, steps to insert before it].
const PUMPS=[
['euth','Why must the definition work as a',[
{k:'say',t:`Why would anyone need a <b>standard</b> rather than examples? Imagine you’re a new referee. Your trainer shows you three clips: “that was a foul, that was a foul, that was a foul.” Then a weird play happens that looks like none of the clips.`},
{k:'ask',q:'What do you need to call the weird play correctly?',o:[
['The rule itself: what makes any play a foul. Then you can check this one against it',1,'Exactly. Clips can’t settle a new, borderline case; a rule (a standard) can. Euthyphro’s case, prosecuting his father, is exactly that kind of borderline case.'],
['More clips',0,'No number of clips covers every new play. You need the rule that all fouls fall under: that is what Socrates means by the form.']]}]],
['euth','<b>Third definition (9e),</b>',[
{k:'say',t:`Before the dilemma, a warm-up that has the same shape. Think about a joke. Two possible stories:<br>(a) People laugh at it <b>because it is funny</b>: there is something in the joke itself.<br>(b) It is funny <b>because people laugh at it</b>: “funny” just means “gets laughs.”`},
{k:'ask',q:'Most of us believe (a). Now suppose someone <b>defines</b> “funny” as “what people laugh at.” Under story (a), has he told you what funniness <i>is</i>?',o:[
['No. He told you a <b>result</b> of funniness (people laugh), not the thing in the joke that causes the laughing',1,'Right. If laughter comes <b>because</b> the joke is funny, “gets laughs” is a symptom of funniness, not funniness itself. Keep this: it is exactly what goes wrong for Euthyphro.'],
['Yes, perfectly',0,'Under (a) the laughing comes <b>after</b> and <b>because of</b> the funniness. So “what people laugh at” names a result, not what makes the joke funny.']]},
{k:'ask',q:'And under story (b), “funny because people laugh”: what would follow?',o:[
['Funniness would have no basis: if everyone laughed at a car crash, it would be funny. Whatever the crowd happens to laugh at, for no reason, counts',1,'Yes: that horn is <b>arbitrary</b>. Swap “joke” for “act,” “laughing” for “the gods loving,” “funny” for “pious,” and you have the Euthyphro dilemma.'],
['Nothing strange',0,'Then anything people laughed at, for any reason or none, would be funny. That is the arbitrary horn.']]}]],
['euth','So now we have two “because” facts',[
{k:'type',q:'Quick check, in your own words: why is “being carried” a <b>result</b> rather than a <b>reason</b>?',m:'Something counts as a carried thing only because someone is carrying it; the carrying comes first and the state of being carried follows from it. You can’t say someone carries the box because it is “a carried box.” Likewise something is god-loved only because the gods love it.'}]],
['euth','Now suppose, as definition 3 says',[
{k:'say',t:`Back to the joke, to see the trap in miniature. Euthyphro holds both: <b>(1)</b> the joke gets laughed at <b>because it is funny</b>; and <b>(2)</b> the joke is “laughed-at” <b>because people laugh at it</b> (obviously). Now he says “funny” and “laughed-at” are <b>the same thing</b>.`},
{k:'ask',q:'Swap “laughed-at” in for “funny” in (1). What does (1) now say?',o:[
['“It gets laughed at because it is laughed-at”: the laughing would be the reason for the laughing, which is backwards from (2)',1,'Yes. One sentence says the laughing comes first; the other says something else comes first. They can’t both be about the same thing. So “funny” ≠ “laughed-at,” and “pious” ≠ “god-loved.”'],
['Nothing changes',0,'Try it: “people laugh at it because it is laughed-at.” That makes the result its own reason, backwards from (2).']]}]],
['euth','Horse-care makes horses better',[
{k:'ask',q:'Warm-up: what does a <b>dog groomer</b> do for a dog, and what does a <b>car mechanic</b> do for a car?',o:[
['Makes it better off: cleaner, healthier, running better. Caring for something means improving it',1,'Right. “Care” (therapeia) aims at the good of the thing cared for. Now apply that to the gods.'],
['Uses it for their own benefit',0,'Care aims at the good of what is cared for: the groomed dog, the repaired car are better off.']]}]],

['apol','After questioning a famous politician',[
{k:'say',t:`A warm-up. Two students face a question they can’t answer. One <b>confidently writes a wrong answer</b> and moves on. The other writes <b>“I don’t know,”</b> and makes a note to look it up.`},
{k:'ask',q:'Neither knows the answer. Is either one in a better position?',o:[
['The second: he isn’t fooled about what he knows, so he can still learn. The first won’t even look, because he thinks he already knows',1,'That is Socrates’ whole edge. It’s a small difference (neither knows) but it decides who can learn.'],
['The first, because he answered',0,'The first is wrong <b>and</b> doesn’t know he’s wrong, so he won’t look it up. The second knows his gap, and can fill it.']]}]],
['apol','Match each move in the cross-examination',[
{k:'ask',q:'Warm-up for the second move. You share an apartment. Would you <b>deliberately</b> turn your roommate into a meaner, more dishonest person?',o:[
['No: I’d be the one living with them. Making people around you worse comes back on you',1,'Socrates’ exact reasoning: bad people harm those near them; nobody wants to be harmed; so nobody corrupts their companions on purpose. If Socrates does it, it’s by mistake.'],
['Yes, if I felt like it',0,'You’d be harming yourself: bad people do bad things to those near them. That’s the premise Socrates uses.']]},
{k:'ask',q:'Warm-up for the third move. If you believe puppies exist, must you believe dogs exist?',o:[
['Yes: puppies are the young of dogs. You can’t believe in the children without the parents',1,'That is the mules argument. Spirits (daimones) are gods or children of gods; so believing in spiritual things means believing in gods. Meletus’ “total atheist” charge contradicts his own indictment.'],
['No',0,'Puppies are baby dogs, so believing in puppies commits you to dogs. Same with spirits and gods, or mules and horses and donkeys.']]}]],
['apol','Why is <b>fearing death</b> itself',[
{k:'ask',q:'Warm-up: you get a sealed envelope. You have no idea what’s inside. Should you be terrified of it?',o:[
['Not reasonably: terror assumes I know it’s bad, and I don’t know what it is',1,'Right. Fear of the unknown quietly pretends to know the unknown is bad. Socrates says that’s exactly the false wisdom he exposes.'],
['Yes, obviously',0,'Being terrified assumes it’s something bad. But you don’t know that; it might be good. That is Socrates’ point about death.']]}]],

['meno1','Socrates says he can’t answer: he doesn’t even know',[
{k:'ask',q:'Warm-up: I ask you, “Is a <b>glorp</b> expensive?” You’ve never heard the word. Can you answer?',o:[
['No: I can’t say what a glorp is like until I know what a glorp is',1,'Exactly the priority of definition. Meno asks whether virtue is teachable (what it’s like) before anyone knows what virtue is.'],
['Yes, probably expensive',0,'You’d be guessing. To know what something is like, you first need to know what it is.']]}]],
['meno1','Socrates then argues that all virtue is the same',[
{k:'ask',q:'Warm-up: is being <b>healthy</b> something different in a man and in a woman, or a child and an old man?',o:[
['Same thing: health is health, in anyone',1,'Socrates’ point (72d–e): health, size and strength are the same wherever they occur. Why should virtue be different?'],
['Different things',0,'Health is the same condition in everyone. That’s Socrates’ analogy for virtue.']]}]],
['meno1','Second half: virtue = the <b>power to acquire',[
{k:'ask',q:'Warm-up: someone defines a <b>good driver</b> as “someone who can get to places, driving well.” What’s wrong with that definition?',o:[
['It uses “well” (good driving) to define the good driver: it smuggles in the very thing to be explained',1,'Right. Meno does the same: virtue = getting goods <b>justly</b>, but justice is part of virtue. The definition leans on what it is supposed to define.'],
['It’s too short',0,'The problem: “driving well” already contains “good driver.” That’s circular, just like using justice (a part of virtue) to define virtue.']]}]],
['meno1','First half, “desire fine things”',[
{k:'ask',q:'Warm-up: does anyone order a meal <b>believing</b> it will give them food poisoning and make them miserable?',o:[
['No. People order bad meals by mistake, thinking they’re good, or at least worth it',1,'That’s Socrates’ premise: no one wants what they see as bad for them. “Desiring bad things” is really a mistake about what’s good.'],
['Yes, often',0,'If you truly believed it would make you sick and miserable, you wouldn’t order it. Bad choices come from mistakes about what’s good.']]}]],

['meno2','<b>Socrates’ reply (81a–e)</b>',[
{k:'say',t:`A warm-up from ordinary life. You’re trying to remember an actor’s name. You don’t know it, but when a friend suggests “Tom Hanks?” you say <b>“No, that’s not it”</b>, and when they say the right name, you say <b>“Yes! That’s it.”</b>`},
{k:'ask',q:'Did you know the name, or not?',o:[
['In a way both: I couldn’t say it, but something in me could reject wrong answers and recognize the right one',1,'That middle state is exactly what Meno’s paradox ignores. The paradox assumes you either know something completely or not at all. Recollection says learning works like this tip-of-the-tongue case.'],
['Not at all',0,'If you knew nothing at all, you couldn’t reject “Tom Hanks” or recognize the right name. You were in a middle state: that’s what the paradox misses.']]}]],
['meno2','His second try: 3 feet',[
{k:'type',q:'Quick check: what did Socrates do to the boy, and what did he carefully <b>not</b> do?',m:'He only asked questions and drew figures; he never told the boy the answer or taught him geometry. The boy produced each answer himself, first wrong ones, then the right one.'}]],

['meno3','The argument that virtue is knowledge (87d',[
{k:'ask',q:'Warm-up: is a <b>very sharp knife</b> a good thing?',o:[
['It depends who uses it: in a surgeon’s hand it heals, in a toddler’s it hurts. It needs knowledge of how to use it',1,'That is the whole argument in one image. Every “good” (wealth, health, even courage) helps or harms depending on whether wisdom guides it. So what is always good must be the wisdom itself.'],
['Always good',0,'In a toddler’s hand it’s dangerous. Whether it benefits depends on wise use, and that is Socrates’ point.']]}]],
['meno3','Then why is knowledge prized more?',[
{k:'ask',q:'Warm-up: you <b>memorized</b> that the answer to a test problem is 42, but you don’t know why. Your friend <b>understands</b> how to get 42. A week later the teacher changes the numbers slightly. Who still gets it right?',o:[
['My friend: understanding the reason keeps the answer stable and lets it adapt; a memorized answer slips away or breaks',1,'That is the Daedalus point. A true opinion (the memorized 42) works today but runs off; knowledge is the same truth tied down by the reason why.'],
['Both equally',0,'The memorized answer has nothing holding it in place. Understanding the reason ties it down. That is the difference between true opinion and knowledge.']]}]],

['phd1','Socrates’ startling claim (64a)',[
{k:'ask',q:'Warm-up: a runner trains every day for years for a marathon. On race morning, should she panic that the race has come?',o:[
['No, it’s what she’s been preparing for. Panicking would be absurd',1,'Socrates’ argument has exactly this shape: if philosophy is training for what death does, the philosopher can’t sensibly fear death.'],
['Yes',0,'It would be ridiculous to train for years and then dread the event. Socrates says the same of the philosopher and death.']]}]],
['phd1','Is the body a <b>help</b> or a <b>hindrance</b>',[
{k:'ask',q:'Warm-up: try to solve a hard math proof while starving, with a toothache and loud music on. Does your body help your thinking or get in the way?',o:[
['Gets in the way: hunger, pain and noise drag attention away from the problem',1,'Socrates generalizes: the body’s needs, pleasures, pains and senses all distract the soul. Thinking is best when the soul is “itself by itself.”'],
['Helps',0,'Hunger and pain pull your attention off the proof. That’s the Phaedo’s point about the body.']]}]],
['phd1','Now the <b>Forms vs. the things we see</b>',[
{k:'say',t:`A warm-up about perfect equality. Take two pencils that look exactly the same length. Measure them with a fine ruler: one is a hair longer. Measure any two physical things closely enough and they differ.`},
{k:'ask',q:'Have you ever <b>seen</b> two perfectly equal things? Yet do you know what perfect equality is?',o:[
['I’ve never seen it, but I know exactly what it is: that’s how I can tell the pencils aren’t quite it',1,'This is Socrates’ puzzle. You have an idea of something you’ve never seen. And you use it to grade what you do see. Where did it come from?'],
['I’ve seen it many times',0,'Every physical pair, measured finely enough, differs. Yet you know what perfect equality is, and use it to judge them.']]}]],
['phd1','To judge that something <b>falls short</b>',[
{k:'ask',q:'Warm-up: you look at a sketch of your best friend and say, “Not a good likeness: the nose is wrong.” What must you already know to say that?',o:[
['What my friend actually looks like. You can only see that a copy falls short if you know the original',1,'Right. Now: we see equal sticks “fall short” of equality from the first time we see them. So we must have known Equality before we ever saw anything.'],
['Nothing',0,'Without knowing your friend’s face, you couldn’t tell the nose is wrong. Judging a copy needs prior knowledge of the original.']]}]],

['phd2','<b>Argument 1: from opposites',[
{k:'ask',q:'Warm-up: can a cup of coffee <b>become</b> cold without having been warmer before? Can you <b>wake up</b> without having been asleep?',o:[
['No: becoming cold means coming from warmer; waking up means coming from sleep. Things become F from being not-F',1,'That is the principle the first argument generalizes: whatever comes to be comes from its opposite.'],
['Yes',0,'To become cold it must have been warmer; to wake you must have been asleep. Becoming always starts from the opposite.']]}]],
['phd2','<b>Argument 3: from affinity (78b',[
{k:'ask',q:'Warm-up: which can fall apart, a Lego castle or a single Lego stud (imagine it truly has no parts)?',o:[
['The castle: things put together from parts can come apart. Something with no parts has nothing to come apart into',1,'That is the key premise of the affinity argument. Composite things dissolve; simple things don’t. So: is the soul more like the castle or the stud?'],
['Both equally',0,'Falling apart means separating into parts. Something with no parts can’t do that. Composite things dissolve; simple ones don’t.']]}]],
['phd2','<b>Reply 3 (94b',[
{k:'ask',q:'Warm-up: can the tune of a guitar <b>refuse</b> to go along with what its strings are doing? Can the strings be slack while the tune insists on being tight?',o:[
['No: the tune just is what the strings are doing; it can’t push back against them',1,'But your soul does push back against your body: you’re thirsty and refuse to drink. So the soul can’t be the body’s “tune.”'],
['Yes',0,'A tune is a result of the strings; it can never oppose them. The soul opposes the body. So the soul isn’t a tune.']]}]],
['phd2','But “deathless” might mean only',[
{k:'ask',q:'Warm-up: a <b>fireproof</b> safe is in a burning building. What happens to it when the fire reaches it?',o:[
['It doesn’t burn and doesn’t get destroyed: it comes through intact',1,'Socrates’ last step has this shape: being deathless (unable to be dead) means that when death comes, the soul doesn’t perish but “withdraws” intact, as a truly fireproof safe survives the fire.'],
['It melts',0,'Being fireproof means it survives the fire. Socrates argues that being deathless likewise means surviving death, not being destroyed by it.']]}]],

['rep1','<b>Book II: Glaucon’s challenge.</b>',[
{k:'sort',q:'Warm-up before Glaucon’s map. Why would you want each of these?',b:['Just for itself','For itself and its results','Only for its results'],items:[
['The taste of ice cream',0,'You enjoy it for itself; nothing further needed.'],
['Being healthy',1,'Good to have in itself, and it lets you do other things.'],
['A root canal',2,'Unpleasant in itself; you put up with it only for the result.'],
['Being able to see',1,'Good in itself, and useful.'],
['A boring job you take only for the paycheck',2,'Only for what it gets you.']]},
{k:'ask',q:'Where would most people honestly put <b>being just (honest, fair)</b>?',o:[
['With the root canal and the boring job: a burden we accept for its results, like a good reputation and staying out of trouble',1,'That is Glaucon’s point about “the many.” Socrates must show justice belongs with health and sight.'],
['With ice cream',0,'Most people see justice as a cost: you pay it for the rewards. That is exactly what Glaucon challenges Socrates to disprove.']]}]],
['rep1','<b>Part 2, the Ring of Gyges',[
{k:'ask',q:'Warm-up, honestly: if you had an app that made you <b>completely undetectable</b>, with zero chance of ever being caught, would you be tempted to break rules you now keep?',o:[
['Probably, at least sometimes. That suggests some of my “justice” is really fear of being caught',1,'That is exactly what Glaucon wants you to feel. If justice is kept only out of fear of consequences, it’s valued only for its results.'],
['Never',0,'Maybe! But Glaucon bets that most people, honestly, would. If so, they are just only from fear of being caught.']]}]],
['rep1','<b>The function argument (352d',[
{k:'ask',q:'Warm-up: what makes a <b>knife</b> a good knife? Not its color or price, but…',o:[
['Cutting well, because cutting is what a knife is for',1,'So “good” for a thing means doing its job well. Socrates then asks what the soul is for, and what makes it do its job well.'],
['Being expensive',0,'A good knife is one that cuts well: it does its job. That’s the idea of function.']]}]],

['rep4','<b>Now the soul.</b> If the soul is like the city',[
{k:'ask',q:'Warm-up: it’s 1 a.m. You <b>want</b> to keep scrolling on your phone, and at the very same moment you <b>want</b> to put it down and sleep. Is one undivided “you” wanting both?',o:[
['It feels like two different parts of me pulling against each other',1,'That feeling is the root of Plato’s argument. He makes it precise: one thing can’t pull two opposite ways about the same thing at the same moment, so there must be two parts.'],
['Yes, one undivided me',0,'One and the same thing pulling both toward and away from the phone at the same moment? Plato says that’s impossible: two parts are at work.']]}]],
['rep4','<b>Leontius (439e',[
{k:'ask',q:'Warm-up: you slow down to stare at a car crash, and at the same moment you feel <b>disgusted with yourself</b> for staring. Is the disgust just another desire, or is it something fighting the desire?',o:[
['It’s fighting the desire: anger at myself, siding against the urge to look',1,'That is Leontius exactly. The anger isn’t calculation (reason) and isn’t the urge (appetite). It is a third thing: spirit.'],
['Just another desire',0,'The self-disgust opposes the desire to look. By the principle of opposites, it must come from a different part: spirit.']]}]],
['rep4','Socrates then compares justice to <b>health</b>',[
{k:'ask',q:'Warm-up: would you trade your health for a billion dollars if it meant constant illness and pain, unable to enjoy any of it?',o:[
['No: health isn’t just useful, it’s part of what makes life good at all',1,'That is Socrates’ move. If justice is the health of the soul, asking “does justice pay?” is like asking whether it pays to be healthy.'],
['Yes',0,'With constant illness you couldn’t enjoy the money. Health is good in itself. Socrates says justice is the soul’s health.']]}]],

['rep5','Socrates asks the sight-lover: of all the many beautiful things',[
{k:'ask',q:'Warm-up: is a 6-foot-tall person <b>tall</b>?',o:[
['It depends: tall next to a kindergartener, short next to an NBA center. So the person both is and isn’t tall',1,'That is what Plato means by sensible things being “both F and not-F.” The Form, Tallness itself, is never short. The shifting things are what opinion deals with.'],
['Yes, definitely',0,'Next to a basketball player, short. A sensible thing is tall in one comparison and not in another.']]}]],
['rep5','Is knowledge the same power as opinion?',[
{k:'ask',q:'Warm-up: one thermometer is <b>always</b> right; another is <b>sometimes</b> wrong. Are they the same kind of device?',o:[
['No: one is infallible and one isn’t, so they must work differently',1,'Plato applies this to the mind: knowledge can’t be wrong, opinion can; so they are different powers, and different powers have different objects.'],
['Yes',0,'An instrument that can’t err and one that can are different instruments. Same with knowledge and opinion.']]}]],

['rep6','<b>The divided line (509d',[
{k:'ask',q:'Warm-up: a geometry teacher draws a circle on the board. It’s a bit lopsided. Is her proof about <b>that</b> chalk circle?',o:[
['No: it’s about the perfect circle; the chalk drawing is just an aid',1,'That is section C of the line. Mathematicians use visible images to think about things that aren’t visible. Dialectic (D) drops the images entirely.'],
['Yes',0,'If it were about the chalk circle, the proof would be false (it’s lopsided). The proof is about the perfect circle; the drawing is only an image.']]}]],
['rep6','<b>The cave (514a',[
{k:'ask',q:'Warm-up: someone has only ever seen the ocean on a small, grainy phone video. They say, “I know what the ocean is.” Do they?',o:[
['Only a weak copy: they’d be overwhelmed by the real thing and might even think the video is more “normal”',1,'Keep this in mind for the cave: people who have only seen copies take them for reality, and the real thing at first dazzles and confuses them.'],
['Fully',0,'They know a copy. Faced with the real ocean they’d be overwhelmed. That’s the cave prisoners’ situation.']]}]],
['rep6','What does the cave say <b>education</b> is',[
{k:'ask',q:'Warm-up: teaching someone to see the hidden 3-D image in a “magic eye” picture. Can you put the image into their eyes?',o:[
['No: it’s already there and their eyes can already see it; I can only help them look the right way',1,'That is Plato’s view of education: not inserting sight, but turning the soul’s existing power toward the right objects.'],
['Yes, by explaining it',0,'You can’t put the image in their eyes; you can only help them look the right way. That’s “turning around.”']]}]],

['poet','Why must stories told to the young be supervised',[
{k:'ask',q:'Warm-up: kids who watch a lot of one TV show start talking and acting like its characters. Does that worry you?',o:[
['It depends on the characters: kids absorb what they repeatedly see and imitate',1,'That is Plato’s premise. Early stories mold character before reason develops, so what children hear must be chosen carefully.'],
['No, it has no effect',0,'Children clearly absorb and imitate what they watch. Plato builds his whole theory of education on that.']]}]],
['poet','Socrates says anyone could “make” everything',[
{k:'ask',q:'Warm-up: a phone photo of a painting of a chair. How many steps is it from an actual chair? How many from what a chair <b>is</b>?',o:[
['Further and further: the painting copies the chair’s look, the photo copies the painting. Each copy keeps less of the real thing',1,'Plato’s ladder: the Form of bed, the carpenter’s bed, the painter’s bed. The painting copies an <b>appearance</b>, so it is “third from the truth.”'],
['It’s the same as the chair',0,'Each copy is a copy of an appearance, further from the real thing. That’s Plato’s “three removes.”']]}]],
['poet','Next, which part of the soul does imitation appeal to?',[
{k:'ask',q:'Warm-up: a straw in a glass of water looks bent. You know it’s straight. Does it still <b>look</b> bent even while you know better?',o:[
['Yes: part of me keeps seeing it bent even though another part knows, by measuring, it’s straight',1,'Plato uses this to show two parts: one that trusts appearances, one that measures and calculates. Painting and poetry work on the first, lower part.'],
['No, once I know, it looks straight',0,'It keeps looking bent. Part of you trusts the appearance while reason corrects it. Imitation speaks to the appearance-trusting part.']]}]]
];
for(const [id,anchor,steps] of PUMPS){const l=L.find(x=>x.id===id);if(!l){console.warn('no lesson',id);continue}
 const i=l.steps.findIndex(s=>((s.q||'')+(s.t||'')+(s.term||'')).includes(anchor));if(i<0){console.warn('no anchor',id,anchor);continue}
 l.steps.splice(i,0,...steps)}
